// import { api } from "@/src/lib/api";
// import { BrowseQuery, ProductList } from "../types";

// const PAGE_SIZE = 24;
// export const RECOMMENDED_LIMIT = 6;

// export const productService = {
//   list: (query: BrowseQuery) => api<ProductList>("/products",
//     {
//       query: {
//         ...query,
//         limit: PAGE_SIZE
//       }
//     }),
  
//   recommended: async () => {
//     const res = await api<ProductList>("/products", {
//       query: {
//         section: "recommend",
//         sort: "newest",
//         limit: RECOMMENDED_LIMIT
//       }
//     })
//     return res;
//   }
// }

import { apiPage } from "@/src/lib/api";
import type { BrowseQuery, Product } from "../types";

const PAGE_SIZE = 24;
export const RECOMMENDED_LIMIT = 6;
export const TRENDING_LIMIT = 6;

export const productService = {
  list: (query: BrowseQuery, signal?: AbortSignal) =>
    apiPage<Product>("/products", {
      query: { ...query, limit: PAGE_SIZE },
      signal,
    }),

  recommended: (signal?: AbortSignal) =>
    apiPage<Product>("/products", {
      query: { section: "recommended", sort: "newest", limit: RECOMMENDED_LIMIT },
      signal,
    }),
  
  trending: (signal?: AbortSignal) => apiPage<Product>("/products", {
    query: {
      section: "trending",
      limit: TRENDING_LIMIT
    },
    signal,
  }),
};