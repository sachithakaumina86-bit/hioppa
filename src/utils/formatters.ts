export function formatLkr(amount: number): string {
  return `LKR ${Math.round(amount).toLocaleString('en-US')}`;
}

export function clampQuantity(qty: number, max = 99): number {
  if (!Number.isFinite(qty) || qty < 1) return 1;
  return Math.min(Math.floor(qty), max);
}
