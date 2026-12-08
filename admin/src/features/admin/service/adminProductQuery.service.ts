import { apiPage } from "@/src/lib/api";
import { Product } from "../type";

const ADMIN_PAGE_SIZE = 20;

export interface AdminProductQuery {
  q: string;
  page: number;
}

export const adminService = {
  products: (query: AdminProductQuery, signal?: AbortSignal) =>
    apiPage<Product>("/products", {
      query: {
        q: query.q, 
        page: query.page,
        limit: ADMIN_PAGE_SIZE
      },
      signal
    })
}