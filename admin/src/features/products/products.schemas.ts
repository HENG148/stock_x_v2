import { z } from "zod";
import { SECTION_VALUES } from "./constants";
import type { CreateProductInput, FormErrors, ProductFormValues } from "./types";

export const EMPTY_FORM: ProductFormValues = {
  name: "",
  brand: "",
  sku: "",
  categoryId: "",
  subcategoryId: "",
  description: "",
  retailPrice: "",
  imageUrl: "",
  section: "all",
  isFeatured: false,
  featuredUntil: "",
};

export const productFormSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required.").max(200, "Use 200 characters or fewer."),
    brand: z.string().trim().max(100, "Use 100 characters or fewer."),
    sku: z.string().trim().max(100, "Use 100 characters or fewer."),
    categoryId: z.string(),
    subcategoryId: z.string(),
    description: z.string().trim().max(5000, "Use 5000 characters or fewer."),
    retailPrice: z
      .string()
      .trim()
      .regex(/^\d{1,8}(\.\d{1,2})?$/, "Use an amount like 180 or 180.00."),
    imageUrl: z
      .string()
      .trim()
      .max(500, "Use 500 characters or fewer.")
      .refine((value) => value === "" || /^https?:\/\/\S+$/i.test(value), "Use a full http or https link."),
    section: z.enum(SECTION_VALUES),
    isFeatured: z.boolean(),
    featuredUntil: z.string(),
  })
  .superRefine((value, ctx) => {
    if (value.isFeatured && value.featuredUntil && new Date(value.featuredUntil).getTime() <= Date.now()) {
      ctx.addIssue({ code: "custom", path: ["featuredUntil"], message: "Pick a date in the future." });
    }
  });

export function toFormErrors(error: z.ZodError): FormErrors {
  const errors: FormErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof ProductFormValues] = issue.message;
    }
  }
  return errors;
}

export function toCreateInput(values: ProductFormValues): CreateProductInput {
  return {
    name: values.name,
    retailPrice: values.retailPrice,
    brand: values.brand || null,
    sku: values.sku || null,
    description: values.description || null,
    imageUrl: values.imageUrl || null,
    categoryId: values.subcategoryId || values.categoryId || null,
    section: values.section,
    isFeatured: values.isFeatured,
    ...(values.isFeatured && values.featuredUntil
      ? { featuredUntil: new Date(values.featuredUntil).toISOString() }
      : {}),
  };
}