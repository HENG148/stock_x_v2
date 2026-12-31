import { useQuery } from "@tanstack/react-query";
import { productKeys } from "./useProducts";
import { productService } from "../services/products.service";

export function useFeaturedApparel() {
  return useQuery({
    queryKey: productKeys.featured_apparel(),
    queryFn: ({ signal }) => productService.featuredApparel(signal),
    staleTime: 5 * 60_000
  })
}