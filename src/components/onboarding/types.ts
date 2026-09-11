export interface OnboardingData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreedToTerms: boolean;
  otp: string[];
  bvn: string;
  nin: string;
  file: File | null;
}

export const initialOnboardingData: OnboardingData = {
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
  agreedToTerms: false,
  otp: ["", "", "", "", "", ""],
  bvn: "",
  nin: "",
  file: null,
};

export type UpdateOnboardingData = (patch: Partial<OnboardingData>) => void;
