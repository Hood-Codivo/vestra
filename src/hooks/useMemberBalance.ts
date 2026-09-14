import { useQuery } from "@tanstack/react-query";
import { getMemberBalance } from "../lib/api/wallet";

export function useMemberBalance(memberId: string | undefined) {
  return useQuery({
    queryKey: ["getequity-member-balance", memberId],
    queryFn: () => getMemberBalance(memberId as string),
    enabled: Boolean(memberId),
    staleTime: 30_000,
  });
}
