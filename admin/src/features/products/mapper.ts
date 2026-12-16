import { Category } from "../categories/types";
import { SECTION_VALUES } from "./constants";
import { CreateProductInput, Product, ProductFormValues, UpdateProductInput } from "./types";

function baseInput(values: ProductFormValues): Omit<CreateProductInput, "featuredUntil">{
  return {
    name: values.name,
    retailPrice: values.retailPrice,
    brand: values.brand || null,
    sku: values.sku || null,
    description: values.description || null,
    imageUrl: values.imageUrl || null,
    categoryId: values.subcategoryId || values.categoryId || null,
    section: values.section,
    isFeatured: values.isFeatured
  }
}

export function toCreateInput(values: ProductFormValues): CreateProductInput {
  if (values.isFeatured && values.featuredUntil) {
    return { ...baseInput(values), featuredUntil: new Date(values.featuredUntil).toISOString() };
  }
  return baseInput(values)
}

export function toUpdateInput(values: ProductFormValues): UpdateProductInput {
  if (!values.isFeatured) return { ...baseInput(values), featuredUntil: null };
  if (values.featuredUntil) {
    return { ...baseInput(values), featuredUntil: new Date(values.featuredUntil).toISOString() };
  }
  return baseInput(values);
}

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

/** datetime-local wants local time as YYYY-MM-DDTHH:mm. Dates already in the past are left blank. */
function toLocalInput(iso: string | null): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (date.getTime() <= Date.now()) return "";
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export function toFormValues(product: Product, categories: Category[]): ProductFormValues {
  const parentId = categories.find((category) => category.id === product.categoryId)?.parentId ?? null;

  return {
    name: product.name,
    brand: product.brand ?? "",
    sku: product.sku ?? "",
    categoryId: parentId ?? product.categoryId ?? "",
    subcategoryId: parentId ? (product.categoryId ?? "") : "",
    description: product.description ?? "",
    retailPrice: product.retailPrice,
    imageUrl: product.imageUrl ?? "",
    section: SECTION_VALUES.find((value) => value === product.section) ?? "all",
    isFeatured: product.isFeatured,
    featuredUntil: toLocalInput(product.featuredUntil),
  };
}
