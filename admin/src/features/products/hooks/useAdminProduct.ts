"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import type { ProductListQuery } from "../types";
import { productsService } from "../service/products.service";

export const productKeys = {
  all: ["admin-products"] as const,
  list: (query: ProductListQuery) => [...productKeys.all, "list", query] as const,
  detail: (slug: string) => [...productKeys.all, "detail", slug] as const,
};

export function useAdminProducts(query: ProductListQuery) {
  return useQuery({
    queryKey: productKeys.list(query),
    queryFn: ({ signal }) => productsService.list(query, signal),
    placeholderData: keepPreviousData,
  });
}