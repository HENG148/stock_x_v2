import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { BrowseQuery } from "../types";
import { productService } from "../services/products.service";

export const productKeys = {
  all: ["product"] as const,
  list: (query: BrowseQuery) => [...productKeys.all, "list", query] as const,
  recommended: () => [...productKeys.all, "recommended"] as const,
  trending: () => [...productKeys.all, "trending"] as const,
  newArrived: () => [...productKeys.all, "newArrived"] as const,
  trending_sneakers: () => [...productKeys.all, "trending_sneakers"] as const,
  featured_apparel: () => [...productKeys.all, "featured_apparel"] as const,
};

export function useProducts(query: BrowseQuery) {
  return useQuery({
    queryKey: productKeys.list(query),
    queryFn: ({ signal }) => productService.list(query, signal),
    placeholderData: keepPreviousData,
  });
}