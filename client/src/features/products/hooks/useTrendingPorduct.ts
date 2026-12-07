import { useQuery } from "@tanstack/react-query";
import { productKeys } from "./useProducts";
import { productService } from "../services/products.service";

export function useTrendingProducts() {
  return useQuery({
    queryKey: productKeys.trending(),
    queryFn: ({ signal }) => productService.trending(signal),
    staleTime: 5 * 60_000,
  })
}