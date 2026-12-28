import { useQuery } from "@tanstack/react-query";
import { productKeys } from "./useProducts";
import { productService } from "../services/products.service";

export function useNewArrivedProduct() {
  return useQuery({
    queryKey: productKeys.newArrived(),
    queryFn: ({ signal }) => productService.newArrived(signal),
    staleTime: 5 * 60_000
  })
}