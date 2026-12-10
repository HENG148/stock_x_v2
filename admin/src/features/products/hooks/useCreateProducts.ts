import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productsService } from "../service/products.service";
import { productKeys } from "./useAdminProduct";

export function useCreateProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: productsService.create,
    onSuccess: () => queryClient.invalidateQueries({
      queryKey: productKeys.all
    })
  })
};