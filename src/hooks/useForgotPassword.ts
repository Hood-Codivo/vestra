import { useMutation } from "@tanstack/react-query";
import { forgotPassword } from "../lib/api/auth";
import type { ForgotPasswordPayload } from "../lib/schemas/auth";

export function useForgotPassword() {
  return useMutation({
    mutationFn: (payload: ForgotPasswordPayload) => forgotPassword(payload),
  });
}
