import { api } from "@/src/lib/api";
import { BrowseQuery, ProductList } from "../types";

const PAGE_SIZE = 24;
export const RECOMMENDED_LIMIT = 6;

export const productService = {
  list: (query: BrowseQuery) => api<ProductList>("/products",
    {
      query: {
        ...query,
        limit: PAGE_SIZE
      }
    }),

  // recommended: () => api<ProductList>("/products", {
  //   query: {
  //     section: "recommended",
  //     sort: "newest", 
  //     limit: RECOMMENDED_LIMIT
  //   }
  // })
  
  recommended: async () => {
    const res = await api<ProductList>("/products", {
      query: {
        section: "recommend",
        sort: "newest",
        limit: RECOMMENDED_LIMIT
      }
    })
    return res;
  }
}