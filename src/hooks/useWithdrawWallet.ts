import { useMutation } from "@tanstack/react-query";
import { withdrawFromWallet, type WithdrawPayload } from "../lib/api/wallet";

export function useWithdrawWallet() {
  return useMutation({
    mutationFn: ({ memberId, payload }: { memberId: string; payload: WithdrawPayload }) =>
      withdrawFromWallet(memberId, payload),
  });
}
