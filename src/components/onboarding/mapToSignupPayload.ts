import type { SignupPayload } from "../../lib/schemas/auth";
import type { OnboardingData } from "./types";

export function mapToSignupPayload(data: OnboardingData): SignupPayload {
  const phone =
    data.phoneCountryCode === "+234"
      ? data.phone.startsWith("0")
        ? data.phone
        : `0${data.phone}`
      : `${data.phoneCountryCode}${data.phone}`;

  return {
    fname: data.fname.trim(),
    lname: data.lname.trim(),
    email: data.email.trim(),
    phone,
    password: data.password,
    confirmPassword: data.confirmPassword,
    dob: data.dob,
    sex: data.sex as "male" | "female",
    homeAddress: data.homeAddress.trim(),
    city: data.city.trim(),
    state: data.state.trim(),
    country: data.country.trim(),
  };
}
