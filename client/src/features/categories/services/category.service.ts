import { api } from "@/src/lib/api";

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
}

export const categoryService = {
  async list(): Promise<Category[]> {
    const res = await api<unknown>("/categories");
    console.log("categories response:", res);
    return res as Category[];
  }
}