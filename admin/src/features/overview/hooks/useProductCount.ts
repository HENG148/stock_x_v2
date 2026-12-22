import { useQuery } from "@tanstack/react-query"
import { overviewService } from "../overview.service"

export const overviewKeys = {
  productCount: (query: string) => ["overview", "products", query] as const
}

export function useProductCount(query: string) {
  return useQuery({
    queryKey: overviewKeys.productCount(query),
    queryFn: () => overviewService.productCount(query),
    staleTime: 60_000
  })
}