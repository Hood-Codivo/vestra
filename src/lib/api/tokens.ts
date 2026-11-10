import { apiGet, apiPost } from "../http";

export interface TokenDocument {
  _id: string;
  name: string;
  url: string;
  type?: string;
}

export interface TokenAsset {
  name: string;
  image: string;
  about?: string;
  industry?: string;
  country?: string;
  city?: string;
  state?: string;
  website?: string;
  memo?: { memo?: string };
  documents?: TokenDocument[];
  [key: string]: unknown;
}

export interface TokenCreator {
  name: string;
  image?: string;
  slug?: string;
}

export interface GetEquityToken {
  _id: string;
  reference: number;
  name: string;
  symbol: string;
  image: string;
  investment_type: string;
  investment_category: string;
  payout_frequency: string;
  interest: number;
  monthly_interest: number;
  final_rate?: number;
  tenor: number;
  risk: string;
  currency: string;
  country: string;
  custodian?: string;
  rating?: string;
  price: { buy: number; sell: number; exchange: number };
  buy_fee?: number;
  min_trade: { buy: number; sell: number };
  max_trade: { buy: number; sell: number };
  raise_amount: number;
  supply?: number;
  total_raised?: number;
  monthly_payout_enabled?: boolean;
  co_sponsors?: string[];
  creator?: TokenCreator;
  percentage: number;
  maturity: string | null;
  offering_status: string;
  closed: boolean;
  cancelled: boolean;
  exited: boolean;
  offer_opens_at?: string;
  offer_closes_at?: string;
  asset: TokenAsset;
  [key: string]: unknown;
}

export interface GetEquityTokensResult {
  page: number;
  pages: number;
  count: number;
  total: number;
  tokens: GetEquityToken[];
}

export interface GetEquityTokensResponse {
  success: boolean;
  message: string;
  data: {
    status: string;
    message: string;
    data: GetEquityTokensResult;
  };
}

export function getTokens(page = 1) {
  return apiGet<GetEquityTokensResponse>(`/getequity/tokens?page=${page}`);
}

export interface TokenSearchParams {
  name?: string;
  symbol?: string;
  page?: number;
  limit?: number;
  exited?: boolean;
  completed_raise?: boolean;
  privateToken?: boolean;
  investmentType?: string;
}

// Searches by name/symbol across the whole catalog, unlike getTokens() which
// only returns one page at a time - the only way to find a token that isn't
// on the currently loaded page.
export function searchTokens(params: TokenSearchParams) {
  const query = new URLSearchParams();
  if (params.name) query.set("name", params.name);
  if (params.symbol) query.set("symbol", params.symbol);
  if (params.page) query.set("page", String(params.page));
  if (params.limit) query.set("limit", String(params.limit));
  if (params.exited !== undefined) query.set("exited", String(params.exited));
  if (params.completed_raise !== undefined) query.set("completed_raise", String(params.completed_raise));
  if (params.privateToken !== undefined) query.set("privateToken", String(params.privateToken));
  if (params.investmentType) query.set("investmentType", params.investmentType);
  return apiGet<GetEquityTokensResponse>(`/getequity/token/search?${query.toString()}`);
}

export interface GetEquityTokenResponse {
  success: boolean;
  message: string;
  data: {
    status: string;
    message: string;
    data: GetEquityToken;
  };
}

export function getTokenById(tokenId: string) {
  return apiGet<GetEquityTokenResponse>(`/getequity/token/${tokenId}`);
}

export function getRaisingTokens(page = 1) {
  return apiGet<GetEquityTokensResponse>(`/getequity/tokens/raising?page=${page}`);
}

// A member's real token balance - the authoritative source for what they
// currently hold and its live value/earnings (GetEquity's ledger), unlike
// deriving holdings by summing buy/sell orders client-side.
export interface GetEquityMemberTokenBalance extends GetEquityToken {
  balance: string;
  escrow: string;
  lien: string;
  offer_hold: string;
  usd_value: number;
  value: number;
  earnings: number;
}

export interface GetEquityMemberTokensResponse {
  success: boolean;
  message: string;
  data: {
    status: string;
    message: string;
    data: GetEquityMemberTokenBalance[];
  };
}

export function getMemberTokens(memberId: string) {
  return apiGet<GetEquityMemberTokensResponse>(`/getequity/members/tokens/${memberId}`);
}

export interface BuyTokenPayload {
  amount: number;
  currency: string;
}

export interface BuyTokenResponse {
  success: boolean;
  message: string;
  data: {
    status: string;
    message: string;
    data: null;
  };
}

export function buyToken(memberId: string, tokenId: string, payload: BuyTokenPayload) {
  return apiPost<BuyTokenResponse>(
    `/getequity/members/token/buy/${memberId}/${tokenId}`,
    payload,
  );
}

export interface SellTokenPayload {
  amount: number;
  currency: string;
}

export interface SellTokenResponse {
  success: boolean;
  message: string;
  data: {
    status: string;
    message: string;
    data: null;
  };
}

export function sellToken(memberId: string, tokenId: string, payload: SellTokenPayload) {
  return apiPost<SellTokenResponse>(
    `/getequity/members/token/sell/${memberId}/${tokenId}`,
    payload,
  );
}
