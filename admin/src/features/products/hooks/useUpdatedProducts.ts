import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UpdateProductInput } from "../types";
import { productsService } from "../service/products.service";
import { productKeys } from "./useAdminProduct";

interface UpdateProductVariables {
  id: string;
  input: UpdateProductInput;
}

export function useUpdatedProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, input }: UpdateProductVariables) => productsService.update(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: productKeys.all })
  });
}