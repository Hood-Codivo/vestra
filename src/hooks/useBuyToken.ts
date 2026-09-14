import { useMutation } from "@tanstack/react-query";
import { buyToken, type BuyTokenPayload } from "../lib/api/tokens";

export function useBuyToken() {
  return useMutation({
    mutationFn: ({
      memberId,
      tokenId,
      payload,
    }: {
      memberId: string;
      tokenId: string;
      payload: BuyTokenPayload;
    }) => buyToken(memberId, tokenId, payload),
  });
}
