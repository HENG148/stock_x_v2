import { api, apiPage } from "@/src/lib/api"
import { AdminOverview } from "./types";

export const overviewService = {
  async productCount(query: string): Promise<number> {
    const { pagination } = await apiPage<unknown>(`/products?limit=1${query}`);
    return pagination.total;
  },

  get: () => api<AdminOverview>("/admin/overview")
}