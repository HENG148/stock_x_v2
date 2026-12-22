import { api } from "@/src/lib/api";
import { BRANDS } from "../products/schemas";
import { BRANDS_BY_LETTER } from "@/src/constants/brand";

export const brandService = {
  // list: (signal?: AbortSignal) => api<string[]>("/products/brands", { signal }),
  list: async () => BRANDS_BY_LETTER,
};