import { api } from "@/src/lib/api";
import { Category } from "../types";

export const categoriesService = {
  list: (signal?: AbortSignal) => api<Category[]>("/categories", { signal })
};