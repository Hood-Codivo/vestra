import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submitKycIdentity, type KycIdentityPayload } from "../lib/api/kyc";
import { KYC_STATUS_QUERY_KEY } from "./useKycStatus";

export function useSubmitKyc() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: KycIdentityPayload) => submitKycIdentity(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KYC_STATUS_QUERY_KEY });
    },
  });
}
