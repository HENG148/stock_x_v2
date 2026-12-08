import { useQuery } from "@tanstack/react-query";
import { authService } from "../service/auth.service";

export const authKeys = {
  session: ["auth", "session"]as const,
};

export function useSession() {
  const { data, isLoading } = useQuery({
    queryKey: authKeys.session,
    queryFn: authService.me,
    retry: false,
    staleTime: 5 * 60_000,
  });
  return {
    user: data ?? null,
    isLoggedIn: Boolean(data),
    isLoading
  }
};