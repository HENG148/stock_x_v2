import z from "zod";

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "price_asc", label: "Price: low to high" },
  { value: "price_desc", label: "Price: high to low" }
] as const;

export const BRANDS = [
  "Nike",
  "Jordan",
  "Adidas",
  "New Balance",
  "Yeezy"
] as const;

export const sortSchema = z.enum(["newest", "price_asc", "price_desc"]);

const optionalText = z.string().trim().min(1).optional().catch(undefined);

export const browseParamsSchema = z.object({
  q: optionalText,
  brand: optionalText,
  section: optionalText,
  sort: sortSchema.catch("newest"),
  page: z.coerce.number().int().min(1).catch(1)
})

export type BrowseParams = z.infer<typeof browseParamsSchema>;