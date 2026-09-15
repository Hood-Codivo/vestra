import { apiGet, apiPost } from "../http";

export const KYC_STATUS = {
  NOT_STARTED: "NOT_STARTED",
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
} as const;

export type KycStatus = (typeof KYC_STATUS)[keyof typeof KYC_STATUS];

export interface KycIdentityPayload {
  bvn: string;
  nin: string;
}

export interface KycIdentityResponse {
  success: boolean;
  message: string;
  data: {
    kycStatus: KycStatus;
  };
}

export function submitKycIdentity(payload: KycIdentityPayload) {
  return apiPost<KycIdentityResponse>("/kyc/identity", payload);
}

export interface KycStatusResponse {
  success: boolean;
  message: string;
  data: {
    kycStatus: KycStatus;
    kycSubmittedAt?: string;
  };
}

export function getKycStatus() {
  return apiGet<KycStatusResponse>("/kyc/status");
}
