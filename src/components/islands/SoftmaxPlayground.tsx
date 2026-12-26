import { useMemo, useState } from 'react';

interface Candidate {
  token: string;
  logit: number;
}

const CANDIDATES: Candidate[] = [
  { token: 'eval', logit: 3.1 },
  { token: 'benchmark', logit: 2.35 },
  { token: 'harness', logit: 1.75 },
  { token: 'metric', logit: 1.1 },
  { token: 'trace', logit: 0.45 },
];

export default function SoftmaxPlayground() {
  const [temperature, setTemperature] = useState(0.7);
  const [topP, setTopP] = useState(0.95);
  const [samples, setSamples] = useState<string[]>([]);

  const distribution = useMemo(() => {
    const t = Math.max(0.1, temperature);
    const maxLogit = Math.max(...CANDIDATES.map((c) => c.logit));
    const exps = CANDIDATES.map((c) => Math.exp((c.logit - maxLogit) / t));
    const sum = exps.reduce((a, b) => a + b, 0);

    let cumulative = 0;
    return CANDIDATES.map((c, idx) => {
      const prob = exps[idx] / sum;
      const included = cumulative < topP || idx === 0;
      cumulative += prob;
      return { ...c, prob, included };
    });
  }, [temperature, topP]);

  const entropy = useMemo(() => {
    return -distribution.reduce((acc, item) => {
      return item.prob > 0 ? acc + item.prob * Math.log2(item.prob) : acc;
    }, 0);
  }, [distribution]);

  function sampleOnce() {
    const active = distribution.filter((d) => d.included);
    const total = active.reduce((acc, d) => acc + d.prob, 0);
    let r = Math.random() * total;
    let chosen = active[0].token;
    for (const item of active) {
      r -= item.prob;
      if (r <= 0) {
        chosen = item.token;
        break;
      }
    }
    setSamples((prev) => [chosen, ...prev].slice(0, 8));
  }

  return (
    <div
      className="my-7 rounded-[12px] p-5 sm:p-6"
      style={{
        backgroundColor: 'var(--ds-background-100)',
        boxShadow: 'var(--ds-shadow-border-small)',
      }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="ds-dot-lg"
            style={{ backgroundColor: 'var(--ds-status-blue)' }}
          />
          <span className="text-[14px] font-medium" style={{ color: 'var(--ds-text-primary)' }}>
            Interactive Softmax &amp; Top-P Sampler
          </span>
          <span className="ds-pill font-mono text-[11px]">React Island</span>
        </div>
        <span className="font-mono text-[12px]" style={{ color: 'var(--ds-text-secondary)' }}>
          Entropy: <strong style={{ color: 'var(--ds-text-primary)' }}>{entropy.toFixed(2)} bits</strong>
        </span>
      </div>

      <p className="mb-4 break-words text-[13px]" style={{ color: 'var(--ds-text-secondary)' }}>
        Prompt prefix: <code className="font-mono text-[12.5px]">"Before shipping a model change, always run the"</code>
      </p>

      <div className="mb-5 grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="flex justify-between text-[12.5px]" style={{ color: 'var(--ds-text-secondary)' }}>
            <span>Temperature</span>
            <span className="font-mono font-medium" style={{ color: 'var(--ds-text-primary)' }}>
              {temperature.toFixed(2)}
            </span>
          </span>
          <input
            type="range"
            min="0.1"
            max="2.0"
            step="0.05"
            value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
            className="w-full cursor-pointer accent-[#0072F5]"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="flex justify-between text-[12.5px]" style={{ color: 'var(--ds-text-secondary)' }}>
            <span>Top-P (Nucleus Cutoff)</span>
            <span className="font-mono font-medium" style={{ color: 'var(--ds-text-primary)' }}>
              {topP.toFixed(2)}
            </span>
          </span>
          <input
            type="range"
            min="0.2"
            max="1.0"
            step="0.05"
            value={topP}
            onChange={(e) => setTopP(parseFloat(e.target.value))}
            className="w-full cursor-pointer accent-[#0072F5]"
          />
        </label>
      </div>

      <div className="space-y-2.5">
        {distribution.map((item) => {
          const pct = (item.prob * 100).toFixed(1);
          return (
            <div key={item.token} className="grid grid-cols-[76px_1fr_46px] items-center gap-2.5 text-[12.5px] sm:grid-cols-[96px_1fr_52px] sm:gap-3 sm:text-[13px]">
              <span
                className="font-mono font-medium"
                style={{
                  color: item.included ? 'var(--ds-text-primary)' : 'var(--ds-text-muted)',
                  textDecoration: item.included ? 'none' : 'line-through',
                }}
              >
                "{item.token}"
              </span>
              <div
                className="h-2 overflow-hidden rounded-full"
                style={{ backgroundColor: 'var(--ds-background-recessed)' }}
              >
                <div
                  className="h-full rounded-full transition-all duration-150"
                  style={{
                    width: `${Math.max(item.prob * 100, 1.5)}%`,
                    backgroundColor: item.included ? 'var(--ds-blue)' : 'var(--ds-text-muted)',
                    opacity: item.included ? 1 : 0.35,
                  }}
                />
              </div>
              <span
                className="text-right font-mono text-[12px]"
                style={{ color: item.included ? 'var(--ds-text-primary)' : 'var(--ds-text-muted)' }}
              >
                {pct}%
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4" style={{ boxShadow: '0 -1px 0 0 rgba(128,128,128,0.12)' }}>
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={sampleOnce} className="ds-btn-primary">
            Sample Next Token
          </button>
          {samples.length > 0 && (
            <button
              type="button"
              onClick={() => setSamples([])}
              className="ds-btn-ghost text-[12.5px]"
            >
              Clear
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {samples.length === 0 ? (
            <span className="font-mono text-[12px]" style={{ color: 'var(--ds-text-muted)' }}>
              Click to draw from active nucleus
            </span>
          ) : (
            samples.map((s, idx) => (
              <span key={`${s}-${idx}`} className="ds-pill font-mono text-[11.5px]">
                {s}
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
