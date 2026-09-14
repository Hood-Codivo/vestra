import { useMutation } from "@tanstack/react-query";
import { resetPassword } from "../lib/api/auth";
import type { ResetPasswordPayload } from "../lib/schemas/auth";

export function useResetPassword() {
  return useMutation({
    mutationFn: ({ userId, payload }: { userId: string; payload: ResetPasswordPayload }) =>
      resetPassword(userId, payload),
  });
}
