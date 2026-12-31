import { useQuery } from "@tanstack/react-query";
import { productKeys } from "./useProducts";
import { productService } from "../services/products.service";

export function useTrendingSneaker() {
  return useQuery({
    queryKey: productKeys.trending_sneakers(),
    queryFn: ({ signal }) => productService.trendingSneakers(signal),
    staleTime: 5 * 60_000
  })
}