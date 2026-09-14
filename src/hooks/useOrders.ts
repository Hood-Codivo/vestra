import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getOrders } from "../lib/api/orders";

export function useOrders(memberId: string | undefined, page: number) {
  return useQuery({
    queryKey: ["getequity-orders", memberId, page],
    queryFn: () => getOrders(memberId as string, page),
    enabled: Boolean(memberId),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });
}
