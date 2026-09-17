import type { GetEquityTransaction } from "../../lib/api/transactions";

// `amount` on a PURCHASE/SALE row is always the real currency value - no
// need to branch on status for that. The real unit count (volume) is a
// separate figure GetEquity reports back once it has processed the order,
// under a different key depending on whether it was a Buy or a Sell webhook.
export function transactionVolume(tx: GetEquityTransaction): number | undefined {
  return tx.rawData?.transaction?.volume ?? tx.rawData?.order?.amount ?? tx.rawData?.order?.volume;
}

export type TransactionDirection = "credit" | "debit" | "neutral";

const DIRECTION_BY_TYPE: Record<string, TransactionDirection> = {
  DEPOSIT: "credit",
  SALE: "neutral",
  PURCHASE: "neutral",
  INVESTMENT: "debit",
  WITHDRAWAL: "debit",
};

export function transactionDirection(type: string): TransactionDirection {
  return DIRECTION_BY_TYPE[type] ?? "neutral";
}

const LABEL_BY_TYPE: Record<string, string> = {
  DEPOSIT: "Deposit",
  PURCHASE: "Investment",
  SALE: "Sale",
  INVESTMENT: "Fund & Invest",
  WITHDRAWAL: "Withdrawal",
};

export function transactionLabel(type: string): string {
  return LABEL_BY_TYPE[type] ?? type;
}

const TITLE_BY_TYPE: Record<string, string> = {
  DEPOSIT: "Wallet Funding",
  PURCHASE: "Token Purchase",
  SALE: "Token Sale",
  INVESTMENT: "Fund & Invest",
  WITHDRAWAL: "Wallet Withdrawal",
};

export function transactionTitle(tx: GetEquityTransaction): string {
  return TITLE_BY_TYPE[tx.type] ?? transactionLabel(tx.type);
}

const CURRENCY_SYMBOLS: Record<string, string> = {
  NGN: "₦",
  USD: "$",
  GBP: "£",
  EUR: "€",
};

// Full numbers with commas, only abbreviating at ₦1M+ (to 2 decimals) -
// matches the approved design exactly, unlike the K-abbreviated formatMoney()
// used elsewhere in the app.
export function formatTransactionAmount(amount: number, currency: string): string {
  const symbol = CURRENCY_SYMBOLS[currency] ?? `${currency} `;
  if (amount >= 1_000_000) return `${symbol}${(amount / 1_000_000).toFixed(2)}M`;
  return `${symbol}${amount.toLocaleString("en-US")}`;
}
