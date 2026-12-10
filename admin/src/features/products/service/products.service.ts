import { api, apiPage } from "@/src/lib/api";
import { CreateProductInput, Product, ProductListQuery } from "../types";
import { PAGE_SIZE } from "../constants";

export const productsService = {
  list: (query: ProductListQuery, signal?: AbortSignal) => apiPage<Product>(
    "/products", {
      query: {
        ...query, 
        limit: PAGE_SIZE
      },
      signal
    }
  ),

  create: (input: CreateProductInput) => api<Product>(
    "/products", {
      method: "POST",
      body: input
    }
  )
}