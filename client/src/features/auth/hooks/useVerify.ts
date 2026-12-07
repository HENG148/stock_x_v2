import { useMutation } from "@tanstack/react-query";
import { authService } from "../services/auth.service";

export function useVerify() {
  return useMutation({
    mutationFn: authService.verifyCode
  })
}