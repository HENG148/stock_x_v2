import { api, apiPage } from "@/src/lib/api";
import type { BrowseQuery, Product } from "../types";
import { ProductDetailData } from "../details.types";

export const PAGE_SIZE = 24;
export const RECOMMENDED_LIMIT = 6;
export const TRENDING_LIMIT = 6;
export const NEWARRIVED_LIMIT = 6;

const SORT_MAP = {
  newest: { sortBy: "createdAt", order: "desc" },
  price_asc: { sortBy: "retailPrice", order: "asc" },
  price_desc: {sortBy: "retailPrice", order: "desc"}
}

function toServerQuery({ q, sort, ...rest }: BrowseQuery) {
  return {
    ...rest,
    search: q, 
    ...(sort ? SORT_MAP[sort] : {}),
    limit: PAGE_SIZE
  }
}

export const productService = {
  list: (query: BrowseQuery, signal?: AbortSignal) =>
    apiPage<Product>("/products", {
      query: toServerQuery(query),
      signal,
    }),

  getBySlug: (slug: string, signal?: AbortSignal) =>
    api<ProductDetailData>(`/products/${encodeURIComponent(slug)}`, {
      signal,
    }),

  recommended: (signal?: AbortSignal) =>
    apiPage<Product>("/products", {
      query: { section: "recommended", featured: "true", limit: RECOMMENDED_LIMIT },
      signal,
    }),

  trending: (signal?: AbortSignal) =>
    apiPage<Product>("/products", {
      query: { section: "trending", featured: "true", limit: TRENDING_LIMIT },
      signal,
    }),
  
  newArrived: (signal?: AbortSignal) => 
    apiPage<Product>("/new-arrived", {
      query: { section: "newArrived", featured: "tre", limit: NEWARRIVED_LIMIT },
      signal
    })
};