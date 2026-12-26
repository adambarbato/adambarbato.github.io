import type { CollectionEntry } from 'astro:content';

export type WikiEntry = CollectionEntry<'wiki'>;

export interface WikiTreeFolder {
  kind: 'folder';
  key: string; // full folder path e.g. "ml/evals"
  slug: string; // segment e.g. "evals"
  label: string;
  order: number;
  depth: number;
  children: WikiTreeNode[];
  containsActive: boolean;
}

export interface WikiTreePage {
  kind: 'page';
  key: string;
  entry: WikiEntry;
  depth: number;
  isActive: boolean;
}

export type WikiTreeNode = WikiTreeFolder | WikiTreePage;

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

// Optional human-friendly folder labels & sort weights.
// Any new folder added in src/content/wiki/ automatically falls back to Title Case.
const FOLDER_META: Record<string, { label: string; order: number }> = {
  ml: { label: 'ML & AI', order: 1 },
  'ml/evals': { label: 'Evaluations', order: 1 },
  'ml/evals/rubrics': { label: 'Rubrics & Graders', order: 2 },
  'ml/inference': { label: 'Local Inference', order: 2 },
  management: { label: 'Engineering Management', order: 2 },
  'management/people': { label: 'People & 1:1s', order: 1 },
  'management/writing': { label: 'Technical Writing', order: 2 },
  tools: { label: 'Tools & Setup', order: 3 },
};

function formatSegment(segment: string): string {
  return segment
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function getFolderMeta(folderPath: string, segment: string): { label: string; order: number } {
  if (FOLDER_META[folderPath]) return FOLDER_META[folderPath];
  return { label: formatSegment(segment), order: 50 };
}

export function buildWikiTree(entries: WikiEntry[], currentId?: string): WikiTreeNode[] {
  const rootChildren: WikiTreeNode[] = [];
  const folderMap = new Map<string, WikiTreeFolder>();

  function getOrCreateFolder(pathParts: string[]): WikiTreeFolder {
    const key = pathParts.join('/');
    const existing = folderMap.get(key);
    if (existing) return existing;

    const segment = pathParts[pathParts.length - 1];
    const meta = getFolderMeta(key, segment);
    const folder: WikiTreeFolder = {
      kind: 'folder',
      key,
      slug: segment,
      label: meta.label,
      order: meta.order,
      depth: pathParts.length - 1,
      children: [],
      containsActive: false,
    };
    folderMap.set(key, folder);

    if (pathParts.length === 1) {
      rootChildren.push(folder);
    } else {
      const parent = getOrCreateFolder(pathParts.slice(0, -1));
      parent.children.push(folder);
    }
    return folder;
  }

  for (const entry of entries) {
    const parts = entry.id.split('/');
    const isActive = currentId === entry.id;

    if (parts.length === 1) {
      rootChildren.push({
        kind: 'page',
        key: entry.id,
        entry,
        depth: 0,
        isActive,
      });
    } else {
      const folderParts = parts.slice(0, -1);
      const parentFolder = getOrCreateFolder(folderParts);
      parentFolder.children.push({
        kind: 'page',
        key: entry.id,
        entry,
        depth: folderParts.length,
        isActive,
      });

      if (isActive) {
        for (let i = 1; i <= folderParts.length; i++) {
          const ancestor = folderMap.get(folderParts.slice(0, i).join('/'));
          if (ancestor) ancestor.containsActive = true;
        }
      }
    }
  }

  function sortNodes(nodes: WikiTreeNode[]) {
    nodes.sort((a, b) => {
      // Pages before subfolders at same level only if explicitly ordered earlier; otherwise sort by order, then alpha
      const orderA = a.kind === 'folder' ? a.order : a.entry.data.order;
      const orderB = b.kind === 'folder' ? b.order : b.entry.data.order;
      if (orderA !== orderB) return orderA - orderB;
      // If tied, put overview/pages before folders
      if (a.kind !== b.kind) return a.kind === 'page' ? -1 : 1;
      const labelA = a.kind === 'folder' ? a.label : a.entry.data.title;
      const labelB = b.kind === 'folder' ? b.label : b.entry.data.title;
      return labelA.localeCompare(labelB);
    });
    for (const node of nodes) {
      if (node.kind === 'folder') sortNodes(node.children);
    }
  }

  sortNodes(rootChildren);
  return rootChildren;
}

export function flattenWikiPages(nodes: WikiTreeNode[]): WikiEntry[] {
  const result: WikiEntry[] = [];
  for (const node of nodes) {
    if (node.kind === 'page') {
      result.push(node.entry);
    } else {
      result.push(...flattenWikiPages(node.children));
    }
  }
  return result;
}

export function getWikiBreadcrumbs(entry: WikiEntry): BreadcrumbItem[] {
  const parts = entry.id.split('/');
  const crumbs: BreadcrumbItem[] = [{ label: 'Wiki', href: '/wiki/' }];
  for (let i = 0; i < parts.length - 1; i++) {
    const folderPath = parts.slice(0, i + 1).join('/');
    crumbs.push({ label: getFolderMeta(folderPath, parts[i]).label });
  }
  crumbs.push({ label: entry.data.title });
  return crumbs;
}
