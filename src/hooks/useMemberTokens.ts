import { useQuery } from "@tanstack/react-query";
import { getMemberTokens } from "../lib/api/tokens";

export function useMemberTokens(memberId: string | undefined) {
  return useQuery({
    queryKey: ["getequity-member-tokens", memberId],
    queryFn: () => getMemberTokens(memberId as string),
    enabled: Boolean(memberId),
    staleTime: 30_000,
  });
}
