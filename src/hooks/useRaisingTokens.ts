import { useQuery } from "@tanstack/react-query";
import { getRaisingTokens } from "../lib/api/tokens";

export function useRaisingTokens() {
  return useQuery({
    queryKey: ["getequity-tokens", "raising"],
    queryFn: () => getRaisingTokens(),
    staleTime: 60_000,
  });
}
