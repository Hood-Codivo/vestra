import type { GetEquityTransaction } from "../../lib/api/transactions";

// The buy/sell endpoints' own `amount` field is a unit count, not a currency
// value (confirmed live earlier: buying 400 units of a ₦25 token sends
// amount=400). The /transactions/me ledger stores that same raw request
// field verbatim, so PURCHASE/SALE rows carry unit counts here too - they
// must never be rendered as a naira amount. DEPOSIT and INVESTMENT (the
// fund-invest flow) do carry a real currency amount.
const UNIT_BASED_TYPES = new Set(["PURCHASE", "SALE"]);

export function isUnitBased(tx: GetEquityTransaction) {
  return UNIT_BASED_TYPES.has(tx.type);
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
