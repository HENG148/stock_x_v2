import { useQuery } from "@tanstack/react-query";
import { useSession } from "../../auth/hooks/useSession"
import { watchlistService } from "../watchlist.service";

export const watchlistKeys = {
  all: ["watchlist"] as const,
}

export function useWatchlist() {
  const { isLoggedIn } = useSession();
  return useQuery({
    queryKey: watchlistKeys.all,
    queryFn: watchlistService.list,
    enabled: isLoggedIn
  })
}