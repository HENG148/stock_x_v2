import { useMutation, useQueryClient } from "@tanstack/react-query";
import { watchlistService } from "../watchlist.service";
import { watchlistKeys } from "./useWatchlist";

export function useRemoveFromWatchlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: watchlistService.remove,
    onMutate: (productId) => queryClient.setQueryData<string[]>(watchlistKeys.all, (ids = []) => ids.filter((id) => id !== productId)),
    onSettled: () => queryClient.invalidateQueries({ queryKey: watchlistKeys.all }),
  })
}