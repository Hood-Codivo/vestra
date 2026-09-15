export interface KycData {
  bvn: string;
  nin: string;
}

export const initialKycData: KycData = {
  bvn: "",
  nin: "",
};

export type UpdateKycData = (patch: Partial<KycData>) => void;
