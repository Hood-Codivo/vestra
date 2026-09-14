import type { GetEquityOrder } from "../../lib/api/orders";
import { tokenYield } from "../opportunities/tokenFormat";

export function orderValue(order: GetEquityOrder) {
  return order.price * order.amount;
}

// Real progress toward maturity, derived from the order's own createdAt and
// the token's real maturity date - not a fabricated percentage.
export function maturityProgress(order: GetEquityOrder): number {
  if (!order.token?.maturity) return 0;
  const start = new Date(order.createdAt).getTime();
  const end = new Date(order.token.maturity).getTime();
  const now = Date.now();
  if (end <= start) return 100;
  return Math.min(100, Math.max(0, ((now - start) / (end - start)) * 100));
}

export function daysUntilMaturity(order: GetEquityOrder): number {
  if (!order.token?.maturity) return 0;
  return Math.ceil((new Date(order.token.maturity).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

export function isMatured(order: GetEquityOrder): boolean {
  return daysUntilMaturity(order) <= 0;
}

// Projected value at maturity using the token's real annual yield rate,
// applied to the real order value - the same formula used in InvestFlow's
// "Total at Maturity" figure, not an invented number.
export function projectedPayout(order: GetEquityOrder): number {
  if (!order.token) return orderValue(order);
  return orderValue(order) * (1 + tokenYield(order.token) / 100);
}

export const orderTypeStyles: Record<string, string> = {
  Buy: "bg-vestra-teal/10 text-vestra-teal",
  Sell: "bg-orange-50 text-orange-600",
};

export function getOrderStatusStyle(status: string) {
  const normalized = status.toLowerCase();
  if (normalized.includes("active")) return "bg-vestra-teal/10 text-vestra-teal";
  if (normalized.includes("complete") || normalized.includes("paid")) return "bg-slate-100 text-vestra-textDarkMuted";
  if (normalized.includes("cancel") || normalized.includes("fail")) return "bg-red-50 text-red-500";
  if (normalized.includes("pending")) return "bg-orange-50 text-orange-600";
  return "bg-slate-100 text-vestra-textDarkMuted";
}
