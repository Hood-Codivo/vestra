export interface OnboardingData {
  fname: string;
  lname: string;
  email: string;
  password: string;
  confirmPassword: string;
  riskAcknowledged: boolean | null;
  phoneCountryCode: string;
  phone: string;
  dob: string;
  sex: "male" | "female" | "";
  homeAddress: string;
  country: string;
  state: string;
  city: string;
  otp: string[];
}

export const initialOnboardingData: OnboardingData = {
  fname: "",
  lname: "",
  email: "",
  password: "",
  confirmPassword: "",
  riskAcknowledged: null,
  phoneCountryCode: "+234",
  phone: "",
  dob: "",
  sex: "",
  homeAddress: "",
  country: "Nigeria",
  state: "",
  city: "",
  otp: ["", "", "", "", "", ""],
};

export type UpdateOnboardingData = (patch: Partial<OnboardingData>) => void;
