import { useMutation } from "@tanstack/react-query";
import { signup } from "../lib/api/auth";
import type { SignupPayload } from "../lib/schemas/auth";

export function useSignup() {
  return useMutation({
    mutationFn: (payload: SignupPayload) => signup(payload),
  });
}
