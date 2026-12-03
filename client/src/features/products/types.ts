import { BrowseParams } from "./schemas";

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string | null;
  imageUrl: string | null;
  lowestAsk: string | null;
}

export interface PageInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ProductList {
  items: Product[];
  pagination: PageInfo
}

export type BrowseQuery = BrowseParams & { category?: string };