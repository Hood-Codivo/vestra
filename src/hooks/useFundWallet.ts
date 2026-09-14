import { useMutation } from "@tanstack/react-query";
import { fundWallet, type FundWalletPayload } from "../lib/api/wallet";

export function useFundWallet() {
  return useMutation({
    mutationFn: ({ memberId, payload }: { memberId: string; payload: FundWalletPayload }) =>
      fundWallet(memberId, payload),
  });
}
