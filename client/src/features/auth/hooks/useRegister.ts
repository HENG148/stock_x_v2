import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "@/src/features/auth/services/auth.service";
import { authKeys } from "@/src/features/auth/hooks/useSession";

export function useRegister() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authService.register,
    // Harmless if register does not start a session; picks it up if it does.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: authKeys.session }),
  });
}