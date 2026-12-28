import { sql, SQL } from "drizzle-orm";
import { db, DbExecutor } from "../../config/database";
import { BreakdownRow, DateRange, Interval, ScopeFilter, SeriesRow, TopProductRow, TopProductsPage, TotalsRow } from "./analytic.types";

const TIME_ZONE = "Asia/Phnom_Penh";

const LINES = sql`
  FROM orders o
  JOIN order_items oi ON oi.order_id = o.id
  JOIN products p ON p.id = oi.product_id
  LEFT JOIN categories c ON c.id = p.category_id
`;

const LINE_SALES = sql`oi.quantity * oi.price`;

function scopeWhere(range: DateRange, scope: ScopeFilter): SQL {
  const conditions: SQL[] = [
    scope.status
      ? sql`o.status = ${scope.status}`
      : sql`o.status IN ('paid', 'shipped', 'completed')`,
    sql`o.created_at >= (${range.from}::date)::timestamp AT TIME ZONE ${TIME_ZONE}::text`,
    sql`o.created_at < ((${range.to}::date + 1)::timestamp AT TIME ZONE ${TIME_ZONE}::text)`,
  ];
  if (scope.brand) conditions.push(sql`lower(p.brand) = lower(${scope.brand})`);
  if (scope.category) {
    conditions.push(sql`p.category_id IN (
      SELECT id FROM categories
      WHERE slug = ${scope.category}
         OR parent_id IN (SELECT id FROM categories WHERE slug = ${scope.category})
    )`);
  }
  return sql`WHERE ${sql.join(conditions, sql` AND `)}`;
}

const TOP_PRODUCT_SORTS = {
  revenue: sql`sum(${LINE_SALES})`,
  units: sql`sum(oi.quantity)`,
  avgPrice: sql`sum(${LINE_SALES}) / nullif(sum(oi.quantity), 0)`,
} as const;

export interface TopProductsOptions {
  sortBy: keyof typeof TOP_PRODUCT_SORTS;
  order: "asc" | "desc";
  page: number;
  limit: number;
}

export class AnalyticsRepository {
  constructor(private readonly executor: DbExecutor = db) {}

  async totals(range: DateRange, scope: ScopeFilter): Promise<TotalsRow> {
    const result = await this.executor.execute<TotalsRow>(sql`
      SELECT coalesce(round(sum(${LINE_SALES}), 2), 0.00)::text AS sales,
             count(DISTINCT o.id)::int AS orders,
             coalesce(sum(oi.quantity), 0)::int AS units
      ${LINES}
      ${scopeWhere(range, scope)}
    `);
    return result.rows[0] ?? { sales: "0", orders: 0, units: 0 };
  }

  async series(range: DateRange, scope: ScopeFilter, interval: Interval): Promise<SeriesRow[]> {
    const result = await this.executor.execute<SeriesRow>(sql`
      WITH buckets AS (
        SELECT generate_series(
          date_trunc(${interval}::text, (${range.from}::date)::timestamp),
          (${range.to}::date)::timestamp,
          ('1 ' || ${interval}::text)::interval
        ) AS bucket
      ),
      agg AS (
        SELECT date_trunc(${interval}::text, o.created_at AT TIME ZONE ${TIME_ZONE}::text) AS bucket,
               sum(${LINE_SALES}) AS sales,
               count(DISTINCT o.id) AS orders
        ${LINES}
        ${scopeWhere(range, scope)}
        GROUP BY 1
      )
      SELECT to_char(b.bucket, 'YYYY-MM-DD') AS bucket,
             coalesce(round(a.sales, 2), 0.00)::text AS sales,
             coalesce(a.orders, 0)::int AS orders
      FROM buckets b
      LEFT JOIN agg a ON a.bucket = b.bucket
      ORDER BY b.bucket
    `);
    return result.rows;
  }

  async byBrand(range: DateRange, scope: ScopeFilter): Promise<BreakdownRow[]> {
    const result = await this.executor.execute<BreakdownRow>(sql`
      SELECT coalesce(min(p.brand), 'Unbranded') AS name,
             round(sum(${LINE_SALES}), 2)::text AS sales,
             sum(oi.quantity)::int AS units,
             count(DISTINCT o.id)::int AS orders
      ${LINES}
      ${scopeWhere(range, scope)}
      GROUP BY lower(p.brand)
      ORDER BY sum(${LINE_SALES}) DESC, 1
    `);
    return result.rows;
  }

  async byCategory(range: DateRange, scope: ScopeFilter): Promise<BreakdownRow[]> {
    const result = await this.executor.execute<BreakdownRow>(sql`
      SELECT coalesce(c.name, 'Uncategorized') AS name,
             round(sum(${LINE_SALES}), 2)::text AS sales,
             sum(oi.quantity)::int AS units,
             count(DISTINCT o.id)::int AS orders
      ${LINES}
      ${scopeWhere(range, scope)}
      GROUP BY c.id, c.name
      ORDER BY sum(${LINE_SALES}) DESC, 1
    `);
    return result.rows;
  }

  async topProducts(
    range: DateRange,
    scope: ScopeFilter,
    options: TopProductsOptions,
  ): Promise<TopProductsPage> {
    const direction = options.order === "asc" ? sql.raw("ASC") : sql.raw("DESC");
    const where = scopeWhere(range, scope);
    const [items, totals] = await Promise.all([
      this.executor.execute<TopProductRow>(sql`
        SELECT p.id, p.name, p.slug, p.brand,
               p.image_url AS "imageUrl",
               c.name AS category,
               sum(oi.quantity)::int AS units,
               round(sum(${LINE_SALES}), 2)::text AS revenue,
               round(sum(${LINE_SALES}) / nullif(sum(oi.quantity), 0), 2)::text AS "avgPrice"
        ${LINES}
        ${where}
        GROUP BY p.id, c.name
        ORDER BY ${TOP_PRODUCT_SORTS[options.sortBy]} ${direction} NULLS LAST, p.id
        LIMIT ${options.limit} OFFSET ${(options.page - 1) * options.limit}
      `),
      this.executor.execute<{ total: number }>(sql`
        SELECT count(DISTINCT oi.product_id)::int AS total
        ${LINES}
        ${where}
      `),
    ]);
    return { items: items.rows, total: totals.rows[0]?.total ?? 0 };
  }
}

export const analyticsRepository = new AnalyticsRepository();