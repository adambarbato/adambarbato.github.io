import { useState } from 'react';

const MODELS = [
  { label: '7B', params: 7 },
  { label: '14B', params: 14 },
  { label: '32B', params: 32 },
  { label: '70B', params: 70 },
];

const QUANTS = [
  { label: 'FP16', bytesPerParam: 2.0, retention: '100%' },
  { label: 'Q8_0', bytesPerParam: 1.06, retention: '99.6%' },
  { label: 'Q4_K_M', bytesPerParam: 0.58, retention: '97.2%' },
  { label: 'MLX 4-bit', bytesPerParam: 0.56, retention: '96.9%' },
];

export default function QuantizationCalculator() {
  const [params, setParams] = useState(32);
  const [quantIdx, setQuantIdx] = useState(2);
  const [contextK, setContextK] = useState(32);

  const quant = QUANTS[quantIdx];
  const weightsGb = params * quant.bytesPerParam;
  // Approximate KV cache footprint for grouped-query attention
  const kvCacheGb = (params / 32) * (contextK / 32) * 2.4;
  const totalGb = weightsGb + kvCacheGb + 1.2;
  // Approximate M3 Max 400 GB/s memory bandwidth estimate
  const estTokPerSec = Math.round((400 * 0.72) / Math.max(weightsGb, 1));

  return (
    <div
      className="my-6 rounded-[12px] p-5 not-content"
      style={{
        backgroundColor: 'var(--ds-background-100)',
        boxShadow: 'var(--ds-shadow-border-small)',
        color: 'var(--ds-text-primary)',
      }}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="ds-dot-lg" style={{ backgroundColor: 'var(--ds-status-purple)' }} />
          <span className="text-[14px] font-medium">Local VRAM &amp; Bandwidth Estimator</span>
        </div>
        <span className="ds-pill font-mono text-[11px]">React Island</span>
      </div>

      <div className="mb-4 grid gap-4 sm:grid-cols-3">
        <div>
          <div className="mb-1.5 text-[12px]" style={{ color: 'var(--ds-text-secondary)' }}>
            Model Size
          </div>
          <div className="flex flex-wrap gap-1">
            {MODELS.map((m) => (
              <button
                key={m.label}
                type="button"
                onClick={() => setParams(m.params)}
                className="ds-btn-ghost h-7 px-2.5 font-mono text-[12px]"
                data-active={params === m.params ? 'true' : 'false'}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-1.5 text-[12px]" style={{ color: 'var(--ds-text-secondary)' }}>
            Quantization
          </div>
          <div className="flex flex-wrap gap-1">
            {QUANTS.map((q, idx) => (
              <button
                key={q.label}
                type="button"
                onClick={() => setQuantIdx(idx)}
                className="ds-btn-ghost h-7 px-2 font-mono text-[11.5px]"
                data-active={quantIdx === idx ? 'true' : 'false'}
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="flex justify-between text-[12px]" style={{ color: 'var(--ds-text-secondary)' }}>
            <span>Context Window</span>
            <span className="font-mono font-medium" style={{ color: 'var(--ds-text-primary)' }}>
              {contextK}k
            </span>
          </span>
          <input
            type="range"
            min="8"
            max="128"
            step="8"
            value={contextK}
            onChange={(e) => setContextK(parseInt(e.target.value, 10))}
            className="mt-1 w-full cursor-pointer accent-[#0072F5]"
          />
        </label>
      </div>

      <div
        className="grid grid-cols-3 gap-2 rounded-[8px] p-3 sm:gap-3 sm:p-3.5"
        style={{ backgroundColor: 'var(--ds-background-200)', boxShadow: 'var(--ds-shadow-border)' }}
      >
        <div className="min-w-0">
          <div className="text-[11px] sm:text-[11.5px]" style={{ color: 'var(--ds-text-secondary)' }}>
            Est. Memory
          </div>
          <div className="font-mono text-[15px] font-semibold tracking-[-0.03em] sm:text-[20px]">
            {totalGb.toFixed(1)} GB
          </div>
        </div>
        <div className="min-w-0">
          <div className="text-[11px] sm:text-[11.5px]" style={{ color: 'var(--ds-text-secondary)' }}>
            M-Max Decode
          </div>
          <div className="font-mono text-[15px] font-semibold tracking-[-0.03em] sm:text-[20px]">
            ~{estTokPerSec} t/s
          </div>
        </div>
        <div className="min-w-0">
          <div className="text-[11px] sm:text-[11.5px]" style={{ color: 'var(--ds-text-secondary)' }}>
            Eval Retention
          </div>
          <div className="font-mono text-[15px] font-semibold tracking-[-0.03em] sm:text-[20px]">
            {quant.retention}
          </div>
        </div>
      </div>
    </div>
  );
}
