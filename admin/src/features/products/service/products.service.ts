import { api, apiPage } from "@/src/lib/api";
import { CreateProductInput, Product, ProductListQuery, UpdateProductInput } from "../types";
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
  ),

  getBySlug: (slug: string, signal?: AbortSignal) => api<Product>(
    `/products/${slug}`, {signal}
  ),

  update: (id: string, input: UpdateProductInput) => api<Product>(
    `/products/${id}`, {
      method: "PATCH",
      body: input
    }
  )
}