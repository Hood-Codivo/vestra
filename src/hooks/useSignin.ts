import { useMutation } from "@tanstack/react-query";
import { signin } from "../lib/api/auth";
import type { SigninPayload } from "../lib/schemas/auth";

export function useSignin() {
  return useMutation({
    mutationFn: (payload: SigninPayload) => signin(payload),
  });
}
