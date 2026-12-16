import type { ProductSection } from "./constants";

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  categoryId: string | null;
  category: ProductCategory | null;
  name: string;
  brand: string | null;
  sku: string | null;
  slug: string;
  description: string | null;
  retailPrice: string;
  imageUrl: string | null;
  isFeatured: boolean;
  featuredUntil: string | null;
  section: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProductListQuery {
  search?: string;
  page: number;
}

export interface CreateProductInput {
  name: string;
  retailPrice: string;
  brand: string | null;
  sku: string | null;
  description: string | null;
  imageUrl: string | null;
  categoryId: string | null;
  section: ProductSection;
  isFeatured: boolean;
  featuredUntil?: string;
}

export type UpdateProductInput = Omit<CreateProductInput, "featuredUntil"> & {
  featuredUntil?: string | null;
};

export interface ProductFormValues {
  name: string;
  brand: string;
  sku: string;
  categoryId: string;
  subcategoryId: string;
  description: string;
  retailPrice: string;
  imageUrl: string;
  section: ProductSection;
  isFeatured: boolean;
  featuredUntil: string;
}

export type FormErrors = Partial<Record<keyof ProductFormValues, string>>;

export interface FieldsProps {
  values: ProductFormValues;
  errors: FormErrors;
  onChange: <K extends keyof ProductFormValues>(key: K, value: ProductFormValues[K]) => void;
}