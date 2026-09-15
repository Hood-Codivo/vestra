import { useQuery } from "@tanstack/react-query";
import { getKycStatus } from "../lib/api/kyc";

export const KYC_STATUS_QUERY_KEY = ["kyc", "status"];

export function useKycStatus(enabled: boolean) {
  return useQuery({
    queryKey: KYC_STATUS_QUERY_KEY,
    queryFn: getKycStatus,
    enabled,
    retry: false,
  });
}
