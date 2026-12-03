import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../services/auth.service";
import { authKeys } from "./useSession";

export function useLogin() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: authService.login,
    onSuccess: () => queryClient.invalidateQueries({
      queryKey: authKeys.session
    })
  })
};