import { apiGet } from "../http";

export type TransactionType = "DEPOSIT" | "PURCHASE" | "SALE" | "INVESTMENT" | "WITHDRAWAL" | string;
export type TransactionStatus = "PENDING" | "COMPLETED" | "FAILED" | string;

export interface TransactionRawVirtualAccount {
  bankName?: string;
  accountNumber?: string;
  amount?: string;
  note?: string;
  expiresAt?: string;
}

export interface TransactionRawToken {
  _id?: string;
  symbol?: string;
  name?: string;
  price?: number;
}

// The GetEquity webhook that reconciled a Buy carries the real unit count
// under `transaction.volume`; the webhook for a Sell order carries it under
// `order.amount` instead - the two shapes GetEquity actually sends back.
export interface TransactionRawWebhookEntity {
  volume?: number;
  amount?: number;
  price?: number | null;
  type?: string;
}

export interface GetEquityTransaction {
  _id: string;
  user: string;
  amount: number;
  currency: string;
  type: TransactionType;
  status: TransactionStatus;
  reference: string;
  remarks?: string;
  provider?: string;
  getEquityMemberId?: string;
  createdAt: string;
  updatedAt: string;
  rawData?: {
    status?: string;
    message?: string;
    data?: {
      virtualAccount?: TransactionRawVirtualAccount;
      token?: TransactionRawToken;
      [key: string]: unknown;
    } | null;
    transaction?: TransactionRawWebhookEntity;
    order?: TransactionRawWebhookEntity;
    [key: string]: unknown;
  };
}

export interface TransactionsResponse {
  success: boolean;
  message: string;
  data: GetEquityTransaction[];
}

export function getTransactions() {
  return apiGet<TransactionsResponse>(`/transactions/me`);
}
