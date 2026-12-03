import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { BrowseQuery } from "../types";
import { productService } from "../services/products.service";

export const productKeys = {
  all: ["product"] as const,
  list: (query: BrowseQuery) => [...productKeys.all, "list", query] as const,
  recommended: () => [...productKeys.all, "recommended"] as const,
};

export function useProducts(query: BrowseQuery) {
  return useQuery({
    queryKey: productKeys.list(query),
    queryFn: () => productService.list(query),
    placeholderData: keepPreviousData,
  })
}