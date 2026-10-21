import type { GetEquityOrder } from "../../lib/api/orders";
import type { GetEquityMemberTokenBalance } from "../../lib/api/tokens";

// The real balance/value/earnings on a holding come straight from GetEquity's
// ledger, but the ledger doesn't record *when* the position was opened -
// that only exists on the original Buy order. Cross-referencing by token id
// gives a real purchase date to anchor the maturity progress bar, instead of
// fabricating one.
export function firstPurchaseDate(orders: GetEquityOrder[], tokenId: string): string | undefined {
  const buys = orders
    .filter((o) => o.type === "Buy" && o.token?._id === tokenId)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  return buys[0]?.createdAt;
}

export function daysUntilMaturity(token: GetEquityMemberTokenBalance): number {
  if (!token.maturity) return 0;
  return Math.ceil((new Date(token.maturity).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

// A token with no maturity date (e.g. a stock/equity) has no maturity concept
// to apply - it must never be read as "already matured" just because
// daysUntilMaturity falls back to 0 for it.
export function isMaturedHolding(token: GetEquityMemberTokenBalance): boolean {
  return Boolean(token.maturity) && daysUntilMaturity(token) <= 0;
}

export function maturityProgress(token: GetEquityMemberTokenBalance, purchaseDate: string | undefined): number {
  if (!token.maturity || !purchaseDate) return 0;
  const start = new Date(purchaseDate).getTime();
  const end = new Date(token.maturity).getTime();
  const now = Date.now();
  if (end <= start) return 100;
  return Math.min(100, Math.max(0, ((now - start) / (end - start)) * 100));
}

// Real percentage gain on the position: earnings over what was actually put
// in (value already includes the earnings, so cost basis = value - earnings).
export function percentGain(token: GetEquityMemberTokenBalance): number {
  const costBasis = token.value - token.earnings;
  if (costBasis <= 0) return 0;
  return (token.earnings / costBasis) * 100;
}

export function holdingCategoryLabel(token: GetEquityMemberTokenBalance): string {
  return token.investment_category === "Treasury" ? "Gov't Backed" : token.investment_category;
}

const ALLOCATION_PALETTE = ["#0c2620", "#c8a05a", "#2f8f7a", "#7c9885", "#8c6a4f", "#4a5a6a"];

export interface AllocationSlice {
  label: string;
  percent: number;
  color: string;
  value: number;
}

// Real allocation by category, computed from each holding's real value on
// GetEquity's ledger - not derived by summing buy/sell orders client-side.
export function allocationByHolding(holdings: GetEquityMemberTokenBalance[]): AllocationSlice[] {
  const total = holdings.reduce((sum, t) => sum + t.value, 0);
  if (total <= 0) return [];

  const byCategory = new Map<string, number>();
  for (const t of holdings) {
    const key = t.investment_category || "Other";
    byCategory.set(key, (byCategory.get(key) ?? 0) + t.value);
  }

  return Array.from(byCategory.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([label, value], i) => ({
      label,
      value,
      percent: Math.round((value / total) * 1000) / 10,
      color: ALLOCATION_PALETTE[i % ALLOCATION_PALETTE.length],
    }));
}
