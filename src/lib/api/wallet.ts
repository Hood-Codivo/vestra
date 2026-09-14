import { apiGet, apiPost } from "../http";

export interface FundWalletPayload {
  amount: number;
  currency: string;
  paymentMethod: string;
}

export interface VirtualAccount {
  bankName: string;
  accountNumber: string;
  amount: string;
  note: string;
  expiresAt: string;
}

export interface FundWalletResponse {
  success: boolean;
  message: string;
  data: {
    status: string;
    message: string;
    data: {
      paymentMethod: string;
      reference: string;
      email: string;
      virtualAccount: VirtualAccount;
      amountToPay: number;
      amount: number;
      currency: string;
      fees: { flutterwave: number; total: number };
      totalCharge: number;
    };
  };
}

export function fundWallet(memberId: string, payload: FundWalletPayload) {
  return apiPost<FundWalletResponse>(`/getequity/members/wallet/fund/${memberId}`, payload);
}

export interface MemberBalance {
  GUSD: number;
  GKES: number;
  GNGN: number;
  [currency: string]: number;
}

export interface MemberBalanceResponse {
  success: boolean;
  message: string;
  data: {
    status: string;
    message: string;
    data: MemberBalance;
  };
}

export function getMemberBalance(memberId: string) {
  return apiGet<MemberBalanceResponse>(`/getequity/members/balance/${memberId}`);
}

export interface WithdrawPayload {
  amount: number;
  bank_name: string;
  account_name: string;
  account_number: string;
  currency: string;
}

export interface WithdrawResponse {
  success: boolean;
  message: string;
  data: {
    status: string;
    message: string;
    data: unknown;
  };
}

export function withdrawFromWallet(memberId: string, payload: WithdrawPayload) {
  return apiPost<WithdrawResponse>(`/getequity/members/wallet/withdraw/${memberId}`, payload);
}
