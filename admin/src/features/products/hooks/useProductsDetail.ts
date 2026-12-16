import { useQuery } from "@tanstack/react-query";
import { productKeys } from "./useAdminProduct";
import { productsService } from "../service/products.service";

export function useProductDetail(slug: string) {
  return useQuery({
    queryKey: productKeys.detail(slug),
    queryFn: ({ signal}) => productsService.getBySlug(slug, signal)
  })
};