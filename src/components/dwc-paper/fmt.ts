/** Format a duration given in milliseconds. */
export function fmtMs(ms: number): string {
  if (ms >= 1000) return `${(ms / 1000).toFixed(2)} s`;
  if (ms >= 100) return `${ms.toFixed(0)} ms`;
  if (ms >= 10) return `${ms.toFixed(1)} ms`;
  if (ms >= 1) return `${ms.toFixed(2)} ms`;
  if (ms >= 0.1) return `${ms.toFixed(3)} ms`;
  return `${ms.toFixed(4)} ms`;
}

/** Format a byte count with thousands separators. */
export function fmtB(n: number): string {
  return `${n.toLocaleString("en-US")} B`;
}

