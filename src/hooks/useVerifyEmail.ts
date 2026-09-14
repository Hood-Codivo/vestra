import { useMutation } from "@tanstack/react-query";
import { verifyEmail } from "../lib/api/auth";
import type { VerifyEmailPayload } from "../lib/schemas/auth";

export function useVerifyEmail() {
  return useMutation({
    mutationFn: (payload: VerifyEmailPayload) => verifyEmail(payload),
  });
}
