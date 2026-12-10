import { useQuery } from "@tanstack/react-query"
import { categoriesService } from "../service/categories.service"

export const categoryKeys = {
  all: ["categories"] as const,
  list: () => [...categoryKeys.all, "list"] as const,
}

export function useCategories() {
  return useQuery({
    queryKey: categoryKeys.list(),
    queryFn: ({ signal }) => categoriesService.list(signal),
    staleTime: 10 * 60_000,
  })
}