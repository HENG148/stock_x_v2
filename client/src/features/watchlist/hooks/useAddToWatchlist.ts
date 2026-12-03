import { useMutation, useQueryClient } from "@tanstack/react-query";
import { watchlistService } from "../watchlist.service";
import { watchlistKeys } from "./useWatchlist";

export function useAddToWatchlist() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: watchlistService.add,
    onMutate: (productId) => queryClient.setQueryData<string[]>(watchlistKeys.all, (ids = []) => [...ids, productId]),
    onSettled: () => queryClient.invalidateQueries({ queryKey: watchlistKeys.all }),
  })
}