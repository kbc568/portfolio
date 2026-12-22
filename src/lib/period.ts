type Period = { start: string; end: string };

// "2026-07", "2026-09" → "2026.07 ~ 2026.09"
export function formatPeriod({ start, end }: Period) {
  const from = start.replace("-", ".");
  return start === end ? from : `${from} ~ ${end.replace("-", ".")}`;
}
