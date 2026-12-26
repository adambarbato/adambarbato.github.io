/**
 * Toggle top-level sections on or off across the Header, Footer, Home page,
 * and search indexing. Flip any flag to `true` once content is ready to publish.
 */
export const SECTIONS = {
  blog: false,
  wiki: false,
  projects: true,
  benchmarks: false,
} as const;
