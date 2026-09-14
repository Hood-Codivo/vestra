import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getTokens } from "../lib/api/tokens";

export function useTokens(page: number) {
  return useQuery({
    queryKey: ["getequity-tokens", page],
    queryFn: () => getTokens(page),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
}
