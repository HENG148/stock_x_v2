import { and, count, eq, gte, inArray, lt, ne, sql } from "drizzle-orm";
import { db, DbExecutor } from "../../config/database";
import { orders, products, users } from "../../db/schema";

const TZ = sql.raw("'Asia/Phnom_Penh'");

const monthStart = sql`(date_trunc('month', now() AT TIME ZONE ${TZ}) AT TIME ZONE ${TZ})`;
const nextMonthStart = sql`((date_trunc('month', now() AT TIME ZONE ${TZ}) + interval '1 month') AT TIME ZONE ${TZ})`;

const REVENUE_STATUSES = ["paid", "shipped", "completed"] as const;

export interface OverviewTotals {
  revence: string;
  periodStart: Date | string;
  periodEnd: Date | string;
  orders: number;
  products: number;
  customers: number;
}

export class OverviewRepo {
  constructor(private readonly executor: DbExecutor = db) { }
  
  async totals(): Promise<OverviewTotals> {
    const [revenceRow, orderRow, productRow, customerRow] = await Promise.all([
      this.executor
        .select({
          revenue: sql<string>`coalesce (sum(${orders.total}), 0)::text`,
          periodStart: sql<Date>`${monthStart}`,
          periodEnd: sql<Date>`${nextMonthStart}`
        })
        .from(orders)
        .where(
          and(
            inArray(orders.status, [...REVENUE_STATUSES]),
            gte(orders.createdAt, sql`${monthStart}`),
            lt(orders.createdAt, sql`${nextMonthStart}`),
          )
        ),
      this.executor.select({ total: count() }).from(orders).where(ne(orders.status, "cancelled")),
      this.executor.select({ total: count() }).from(products),
      this.executor.select({ total: count() }).from(users).where(eq(users.role, "customer"))
    ]);

    const revenue = revenceRow[0];
    if (!revenue) throw new Error("Failed to load revenue");
    return {
      revence: revenue.revenue,
      periodStart: revenue.periodStart,
      periodEnd: revenue.periodEnd,
      orders: orderRow[0]?.total ?? 0,
      products: productRow[0]?.total ?? 0,
      customers: customerRow[0]?.total ?? 0
    }
  }
}

export const overviewRepo = new OverviewRepo();