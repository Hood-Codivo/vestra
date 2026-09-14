import { z } from "zod";

export const signupSchema = z
  .object({
    fname: z.string().trim().min(1, "First name is required"),
    lname: z.string().trim().min(1, "Last name is required"),
    email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
    phone: z.string().trim().min(7, "Enter a valid phone number"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain an uppercase letter")
      .regex(/\d/, "Password must contain a number")
      .regex(/[^A-Za-z0-9]/, "Password must contain a special character"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    dob: z.string().min(1, "Date of birth is required"),
    sex: z.enum(["male", "female"], { message: "Select a gender" }),
    homeAddress: z.string().trim().min(1, "Home address is required"),
    city: z.string().trim().min(1, "City is required"),
    state: z.string().trim().min(1, "State is required"),
    country: z.string().trim().min(1, "Country is required"),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignupPayload = z.infer<typeof signupSchema>;

export const signinSchema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type SigninPayload = z.infer<typeof signinSchema>;

export const verifyEmailSchema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
  otp: z.string().length(6, "Enter the full 6-digit code"),
});

export type VerifyEmailPayload = z.infer<typeof verifyEmailSchema>;

export const resendOtpSchema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
});

export type ResendOtpPayload = z.infer<typeof resendOtpSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().trim().min(1, "Email is required").email("Enter a valid email address"),
});

export type ForgotPasswordPayload = z.infer<typeof forgotPasswordSchema>;

const passwordRules = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain an uppercase letter")
  .regex(/\d/, "Password must contain a number")
  .regex(/[^A-Za-z0-9]/, "Password must contain a special character");

export const resetPasswordSchema = z
  .object({
    otp: z.string().length(6, "Enter the full 6-digit code"),
    password: passwordRules,
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((value) => value.password === value.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type ResetPasswordPayload = z.infer<typeof resetPasswordSchema>;
