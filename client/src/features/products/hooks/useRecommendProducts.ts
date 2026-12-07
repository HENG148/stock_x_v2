import { useQuery } from "@tanstack/react-query";
import { productKeys } from "./useProducts";
import { productService } from "../services/products.service";

export function useRecommendProducts() {
  return useQuery({
    queryKey: productKeys.recommended(),
    queryFn: ({ signal }) => productService.recommended(signal),
    staleTime: 5 * 60_000,
  });
}