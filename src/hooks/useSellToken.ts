import { useMutation } from "@tanstack/react-query";
import { sellToken, type SellTokenPayload } from "../lib/api/tokens";

export function useSellToken() {
  return useMutation({
    mutationFn: ({
      memberId,
      tokenId,
      payload,
    }: {
      memberId: string;
      tokenId: string;
      payload: SellTokenPayload;
    }) => sellToken(memberId, tokenId, payload),
  });
}
