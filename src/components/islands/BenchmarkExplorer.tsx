import { useMemo, useState } from 'react';

export interface BenchmarkModelRow {
  name: string;
  provider: string;
  score: number;
  latencySec: number;
  costPer1k: number;
  type: 'frontier' | 'fast' | 'local';
}

interface Props {
  title?: string;
  metricLabel?: string;
  models: BenchmarkModelRow[];
}

type MetricKey = 'score' | 'latencySec' | 'costPer1k';
type FilterKey = 'all' | 'frontier' | 'fast' | 'local';

const DOT_COLORS: Record<BenchmarkModelRow['type'], string> = {
  frontier: 'var(--ds-status-blue)',
  fast: 'var(--ds-status-teal)',
  local: 'var(--ds-status-purple)',
};

export default function BenchmarkExplorer({
  title = 'Interactive Benchmark Comparison',
  metricLabel = 'Pass@1 (%)',
  models,
}: Props) {
  const [metric, setMetric] = useState<MetricKey>('score');
  const [filter, setFilter] = useState<FilterKey>('all');

  const rows = useMemo(() => {
    const filtered = filter === 'all' ? models : models.filter((m) => m.type === filter);
    return [...filtered].sort((a, b) => {
      if (metric === 'score') return b.score - a.score;
      return a[metric] - b[metric];
    });
  }, [models, metric, filter]);

  const maxMetricVal = useMemo(() => {
    if (rows.length === 0) return 100;
    if (metric === 'score') return 100;
    return Math.max(...rows.map((r) => r[metric]), 0.1);
  }, [rows, metric]);

  function formatVal(row: BenchmarkModelRow) {
    if (metric === 'score') return `${row.score.toFixed(1)}%`;
    if (metric === 'latencySec') return `${row.latencySec.toFixed(1)}s`;
    return row.costPer1k === 0 ? '$0.00 (local)' : `$${row.costPer1k.toFixed(2)}`;
  }

  function barWidth(row: BenchmarkModelRow) {
    if (metric === 'score') return `${Math.max(4, row.score)}%`;
    if (row[metric] === 0) return '6%';
    return `${Math.max(8, (row[metric] / maxMetricVal) * 100)}%`;
  }

  return (
    <div
      className="rounded-[12px] p-4 sm:p-5"
      style={{
        backgroundColor: 'var(--ds-background-100)',
        boxShadow: 'var(--ds-shadow-border)',
      }}
    >
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[14px] font-medium" style={{ color: 'var(--ds-text-primary)' }}>
            {title}
          </span>
          <span className="ds-pill font-mono text-[11px]">React Island</span>
        </div>

        <div
          className="inline-flex max-w-full flex-wrap self-start rounded-[6px] p-0.5 sm:self-auto"
          style={{
            backgroundColor: 'var(--ds-background-recessed)',
            boxShadow: 'var(--ds-shadow-border)',
          }}
        >
          {(
            [
              ['score', metricLabel],
              ['latencySec', 'Latency'],
              ['costPer1k', 'Cost / 1k'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setMetric(key)}
              className="ds-focusable cursor-pointer rounded-[5px] border-0 px-2.5 py-1 font-mono text-[11.5px] font-medium"
              style={{
                backgroundColor: metric === key ? 'var(--ds-background-100)' : 'transparent',
                color: metric === key ? 'var(--ds-text-primary)' : 'var(--ds-text-secondary)',
                boxShadow: metric === key ? 'var(--ds-shadow-border)' : 'none',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-1.5">
        {(['all', 'frontier', 'fast', 'local'] as const).map((tier) => (
          <button
            key={tier}
            type="button"
            onClick={() => setFilter(tier)}
            className="ds-btn-ghost h-7 px-2.5 text-[12px] capitalize"
            data-active={filter === tier ? 'true' : 'false'}
          >
            {tier !== 'all' && (
              <span className="ds-dot" style={{ backgroundColor: DOT_COLORS[tier] }} />
            )}
            {tier}
          </button>
        ))}
      </div>

      <div className="space-y-3.5 sm:space-y-3">
        {rows.map((row) => (
          <div
            key={row.name}
            className="grid grid-cols-1 gap-1.5 sm:grid-cols-[190px_1fr_88px] sm:items-center sm:gap-3"
          >
            <div className="flex min-w-0 items-center justify-between gap-2 sm:justify-start">
              <div className="flex min-w-0 items-center gap-2">
                <span className="ds-dot" style={{ backgroundColor: DOT_COLORS[row.type] }} />
                <span className="truncate text-[13px] font-medium" style={{ color: 'var(--ds-text-primary)' }}>
                  {row.name}
                </span>
              </div>
              <span
                className="shrink-0 font-mono text-[12.5px] font-medium sm:hidden"
                style={{ color: 'var(--ds-text-primary)' }}
              >
                {formatVal(row)}
              </span>
            </div>

            <div
              className="h-2.5 overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--ds-background-recessed)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: barWidth(row),
                  backgroundColor:
                    metric === 'score' ? 'var(--ds-text-primary)' : 'var(--ds-blue)',
                }}
              />
            </div>

            <span
              className="hidden font-mono text-[12.5px] font-medium sm:block sm:text-right"
              style={{ color: 'var(--ds-text-primary)' }}
            >
              {formatVal(row)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
