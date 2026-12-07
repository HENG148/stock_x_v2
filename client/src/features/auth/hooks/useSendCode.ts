import { useMutation } from "@tanstack/react-query"
import { authService } from "../services/auth.service"

export function useSendCode() {
  return useMutation({
    mutationFn: authService.sendCode
  })
}