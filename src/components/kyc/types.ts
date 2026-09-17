export interface KycData {
  bvn: string;
}

export const initialKycData: KycData = {
  bvn: "",
};

export type UpdateKycData = (patch: Partial<KycData>) => void;
