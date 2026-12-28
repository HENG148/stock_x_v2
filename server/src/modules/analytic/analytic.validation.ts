import z from "zod";
import { paginationQuerySchema, slugSchema, sortQuerySchema } from "../../shared/validators/common";

export const ANALYTICS_STATUSES = ["paid", "shipped", "completed"] as const;
export const REVENUE_INTERVALS = ["day", "week", "month", "year"] as const;
export const COMPARE_MODES = ["none", "previous_period", "previous_year", "custom"] as const;
export const TOP_PRODUCT_SORT_FIELDS = ["revenue", "units", "avgPrice"] as const;

const MAX_RANGE_DAYS = 1100;
const DAY_MS = 24 * 60 * 60 * 1000;

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD")
  .refine((value) => {
    const parsed = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }, { message: "Invalid calendar date" });

const scopeShape = {
  from: dateSchema,
  to: dateSchema,
  brand: z.string().trim().min(1).max(100).optional(),
  category: slugSchema.optional(),
  status: z.enum(ANALYTICS_STATUSES).optional(),
};

const compareShape = {
  compare: z.enum(COMPARE_MODES).default("previous_period"),
  compareFrom: dateSchema.optional(),
  compareTo: dateSchema.optional(),
};

interface RangeFields {
  from: string;
  to: string;
  compare?: (typeof COMPARE_MODES)[number];
  compareFrom?: string;
  compareTo?: string;
}

interface RangeIssue {
  path: string;
  message: string;
}

function spanDays(from: string, to: string): number {
  return (Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS;
}

export function rangeIssues(value: RangeFields): RangeIssue[] {
  const issues: RangeIssue[] = [];
  if (value.from > value.to) issues.push({ path: "from", message: "from must not be after to" });
  else if (spanDays(value.from, value.to) + 1 > MAX_RANGE_DAYS) {
    issues.push({ path: "to", message: `Range must not exceed ${MAX_RANGE_DAYS} days` });
  }
  if (value.compare === "custom") {
    if (!value.compareFrom || !value.compareTo) {
      issues.push({ path: "compareFrom", message: "compareFrom and compareTo are required when compare is custom" });
    } else if (value.compareFrom > value.compareTo) {
      issues.push({ path: "compareFrom", message: "compareFrom must not be after compareTo" });
    }
  }
  return issues;
}

function withRangeChecks<T extends z.ZodType<RangeFields>>(schema: T) {
  return schema.superRefine((value, ctx) => {
    for (const issue of rangeIssues(value)) {
      ctx.addIssue({ code: "custom", message: issue.message, path: [issue.path] });
    }
  });
}

export const salesQuerySchema = withRangeChecks(z.object({ ...scopeShape, ...compareShape }));

export const revenueQuerySchema = withRangeChecks(
  z.object({ ...scopeShape, ...compareShape, interval: z.enum(REVENUE_INTERVALS).default("day") }),
);

export const breakdownQuerySchema = withRangeChecks(z.object(scopeShape));

export const topProductsQuerySchema = withRangeChecks(
  z
    .object(scopeShape)
    .extend(paginationQuerySchema.shape)
    .extend(sortQuerySchema(TOP_PRODUCT_SORT_FIELDS, "revenue").shape),
);

export type SalesQuery = z.infer<typeof salesQuerySchema>;
export type RevenueQuery = z.infer<typeof revenueQuerySchema>;
export type BreakdownQuery = z.infer<typeof breakdownQuerySchema>;
export type TopProductsQuery = z.infer<typeof topProductsQuerySchema>;