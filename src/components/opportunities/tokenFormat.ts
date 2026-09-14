import type { GetEquityToken } from "../../lib/api/tokens";

const currencySymbols: Record<string, string> = {
  NGN: "₦",
  USD: "$",
  GBP: "£",
  EUR: "€",
};

export function formatMoney(amount: number, currency: string) {
  const symbol = currencySymbols[currency] ?? `${currency} `;
  if (amount >= 1_000_000) return `${symbol}${(amount / 1_000_000).toFixed(amount % 1_000_000 === 0 ? 0 : 1)}M`;
  if (amount >= 1_000) return `${symbol}${(amount / 1_000).toFixed(amount % 1_000 === 0 ? 0 : 1)}K`;
  return `${symbol}${amount.toLocaleString("en-US")}`;
}

// Full comma-separated value, never abbreviated to K/M - used on Dashboard,
// Wallet and Transactions, whose designs always show exact figures.
export function formatMoneyFull(amount: number, currency: string) {
  const symbol = currencySymbols[currency] ?? `${currency} `;
  const sign = amount < 0 ? "-" : "";
  return `${sign}${symbol}${Math.abs(amount).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

export function formatTenor(days: number) {
  if (days >= 365) {
    const years = days / 365;
    return years === 1 ? "1 year" : `${years % 1 === 0 ? years : years.toFixed(1)} years`;
  }
  if (days >= 30) {
    const months = Math.round(days / 30);
    return months === 1 ? "1 month" : `${months} months`;
  }
  return `${days} days`;
}

export function formatDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export type TokenStatus = "Open" | "Closing Soon" | "Closed";

export function getTokenStatus(token: GetEquityToken): TokenStatus {
  if (token.closed || token.cancelled || token.exited) return "Closed";

  if (token.offer_closes_at) {
    const closesAt = new Date(token.offer_closes_at).getTime();
    const daysLeft = (closesAt - Date.now()) / (1000 * 60 * 60 * 24);
    if (daysLeft <= 0) return "Closed";
    if (daysLeft <= 3) return "Closing Soon";
  }

  return "Open";
}

export const tokenStatusStyles: Record<TokenStatus, string> = {
  Open: "bg-vestra-teal/10 text-vestra-teal",
  "Closing Soon": "bg-orange-50 text-orange-600",
  Closed: "bg-slate-100 text-vestra-textDarkMuted",
};

export function tokenYield(token: GetEquityToken) {
  return token.final_rate ?? token.interest ?? 0;
}
