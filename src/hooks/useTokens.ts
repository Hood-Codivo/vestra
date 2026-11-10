import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getTokens } from "../lib/api/tokens";

export function useTokens(page: number, enabled = true) {
  return useQuery({
    queryKey: ["getequity-tokens", page],
    queryFn: () => getTokens(page),
    enabled,
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
}
