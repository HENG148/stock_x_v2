import { api } from "@/src/lib/api";

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
}

export const categoryService = {
  async list(): Promise<Category[]> {
    const { items } = await api<{ items: Category[] }>("/categories");
    return items;
  }
}