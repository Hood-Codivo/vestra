import { useQuery } from "@tanstack/react-query";
import { searchTokens, type TokenSearchParams } from "../lib/api/tokens";

export function useTokenSearch(params: TokenSearchParams, enabled = true) {
  return useQuery({
    queryKey: ["getequity-token-search", params],
    queryFn: () => searchTokens(params),
    enabled,
    staleTime: 30_000,
  });
}
