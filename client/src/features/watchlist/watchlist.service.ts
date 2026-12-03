import { api } from "@/src/lib/api"

interface WatchlistEntry {
  productId: string;
}

export const watchlistService = {
  async list(): Promise<string[]>{
    const { items } = await api<{ items: WatchlistEntry[] }>("/watchlist");
    return items.map((entry) => entry.productId);
  },

  add: (productId: string) => api<void>("/watchlist", { method: "POST", body: { productId } }),
  remove: (productId: string) => api<void>(`/watchlist/${productId}`, {method: "DELETE"}),
}