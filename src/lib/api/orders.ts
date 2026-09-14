import { apiGet } from "../http";
import type { GetEquityToken } from "./tokens";

export type OrderType = "Buy" | "Sell";

export interface GetEquityOrder {
  _id: string;
  price: number;
  amount: number;
  type: OrderType;
  status: string;
  currency: string;
  token: GetEquityToken;
  createdAt: string;
  updatedAt: string;
}

export interface GetEquityOrdersResult {
  page: number;
  pages: number;
  count: number;
  total: number;
  orders: GetEquityOrder[];
}

export interface GetEquityOrdersResponse {
  success: boolean;
  message: string;
  data: {
    status: string;
    message: string;
    data: GetEquityOrdersResult;
  };
}

export function getOrders(memberId: string, page = 1) {
  return apiGet<GetEquityOrdersResponse>(`/getequity/members/orders/${memberId}?page=${page}`);
}
