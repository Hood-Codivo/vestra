import { useMutation } from "@tanstack/react-query";
import { resendOtp } from "../lib/api/auth";
import type { ResendOtpPayload } from "../lib/schemas/auth";

export function useResendOtp() {
  return useMutation({
    mutationFn: ({ userId, payload }: { userId: string; payload: ResendOtpPayload }) =>
      resendOtp(userId, payload),
  });
}
