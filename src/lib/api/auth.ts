import { apiGet, apiPost } from "../http";
import type {
  ForgotPasswordPayload,
  ResendOtpPayload,
  ResetPasswordPayload,
  SigninPayload,
  SignupPayload,
  VerifyEmailPayload,
} from "../schemas/auth";

export interface GetEquityKyc {
  bank: boolean;
  identityDocument: string;
  selfie: string;
  address: string;
  accredited: string;
  email: boolean;
  terms: boolean;
}

export interface GetEquityProfile {
  activated: boolean;
  verified: boolean;
  kyc: GetEquityKyc;
}

export interface AuthUser {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  dob?: string;
  sex?: string;
  homeAddress?: string;
  city?: string;
  state?: string;
  country?: string;
  role?: string;
  status?: string;
  kycStatus?: string;
  isEmailVerified?: boolean;
  isPhoneVerified?: boolean;
  createdAt?: string;
  lastLogin?: string;
  getEquityMemberId?: string;
  getEquityProfile?: GetEquityProfile;
}

export interface SignupResponse {
  success: boolean;
  message: string;
  data?: {
    _id: string;
    email: string;
    phone: string;
    firstName: string;
    lastName: string;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    [key: string]: unknown;
  };
}

export function signup(payload: SignupPayload) {
  return apiPost<SignupResponse>("/auth/signup", payload);
}

export interface SigninResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    token: string;
  };
}

export function signin(payload: SigninPayload) {
  return apiPost<SigninResponse>("/auth/signin", payload);
}

export interface ProfileResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    authMethod: string;
  };
}

export function getProfile() {
  return apiGet<ProfileResponse>("/auth/profile");
}

export interface MessageResponse {
  success: boolean;
  message: string;
  data?: unknown;
}

export function verifyEmail(payload: VerifyEmailPayload) {
  return apiPost<MessageResponse>("/auth/verify-email", payload);
}

export function resendOtp(userId: string, payload: ResendOtpPayload) {
  return apiPost<MessageResponse>(`/auth/resend-otp/${userId}`, payload);
}

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
  data: {
    email: string;
    userId: string;
  };
}

export function forgotPassword(payload: ForgotPasswordPayload) {
  return apiPost<ForgotPasswordResponse>("/auth/forgot-password", payload);
}

export function resetPassword(userId: string, payload: ResetPasswordPayload) {
  return apiPost<MessageResponse>(`/auth/reset-password/${userId}`, payload);
}
