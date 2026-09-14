export interface KycData {
  bvn: string;
  nin: string;
  file: File | null;
}

export const initialKycData: KycData = {
  bvn: "",
  nin: "",
  file: null,
};

export type UpdateKycData = (patch: Partial<KycData>) => void;
