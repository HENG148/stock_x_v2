import { buildChange, resolvePreviousRange, shareOf, toPeriodTotals } from "../../utils/analytic";
import { analyticsRepository, AnalyticsRepository } from "./analytic.repository";
import { BreakdownItem, BreakdownRow, DateRange, RevenueDto, RevenuePoint, SalesDto, ScopeFilter, TopProductsPage, UnavailableDto } from "./analytic.types";
import { BreakdownQuery, RevenueQuery, SalesQuery, TopProductsQuery } from "./analytic.validation";

interface ComparableQuery {
  from: string;
  to: string;
  compare: SalesQuery["compare"];
  compareFrom?: string;
  compareTo?: string;
}

function scopeOf(query: { brand?: string; category?: string; status?: ScopeFilter["status"] }): ScopeFilter{
  return {
    brand: query.brand,
    category: query.category,
    status: query.status
  }
}

function rangesOf(query: ComparableQuery): { range: DateRange; previousRange: DateRange | null } {
  const range = { from: query.from, to: query.to };
  const custom =
    query.compareFrom && query.compareTo ? { from: query.compareFrom, to: query.compareTo } : undefined;
  return { range, previousRange: resolvePreviousRange(range, query.compare, custom) };
}

function withShares(rows: BreakdownRow[]): BreakdownItem[] {
  const total = rows.reduce((sum, row) => sum + Number(row.sales), 0);
  return rows.map((row) => ({ ...row, share: shareOf(row.sales, total) }));
}

export class AnalyticsService {
  constructor(private readonly repo: AnalyticsRepository = analyticsRepository) {}

  async sales(query: SalesQuery): Promise<SalesDto> {
    const { range, previousRange } = rangesOf(query);
    const scope = scopeOf(query);
    const [currentRow, previousRow] = await Promise.all([
      this.repo.totals(range, scope),
      previousRange ? this.repo.totals(previousRange, scope) : Promise.resolve(null),
    ]);
    const current = toPeriodTotals(currentRow);
    const previous = previousRow ? toPeriodTotals(previousRow) : null;

    return {
      range,
      previousRange,
      current,
      previous,
      change: previous
        ? {
            sales: buildChange(Number(current.sales), Number(previous.sales), 2),
            orders: buildChange(current.orders, previous.orders, 0),
            units: buildChange(current.units, previous.units, 0),
            aov:
              current.aov !== null && previous.aov !== null
                ? buildChange(Number(current.aov), Number(previous.aov), 2)
                : null,
          }
        : null,
    };
  }

  async revenue(query: RevenueQuery): Promise<RevenueDto> {
    const { range, previousRange } = rangesOf(query);
    const scope = scopeOf(query);
    const [current, previous] = await Promise.all([
      this.repo.series(range, scope, query.interval),
      previousRange ? this.repo.series(previousRange, scope, query.interval) : Promise.resolve(null),
    ]);
    const points: RevenuePoint[] = current.map((row, index) => ({
      ...row,
      previousSales: previous?.[index]?.sales ?? null,
    }));
    return { interval: query.interval, range, previousRange, points };
  }

  async brands(query: BreakdownQuery): Promise<BreakdownItem[]> {
    const rows = await this.repo.byBrand({ from: query.from, to: query.to }, scopeOf(query));
    return withShares(rows);
  }

  async categories(query: BreakdownQuery): Promise<BreakdownItem[]> {
    const rows = await this.repo.byCategory({ from: query.from, to: query.to }, scopeOf(query));
    return withShares(rows);
  }

  topProducts(query: TopProductsQuery): Promise<TopProductsPage> {
    return this.repo.topProducts({ from: query.from, to: query.to }, scopeOf(query), {
      sortBy: query.sortBy,
      order: query.order,
      page: query.page,
      limit: query.limit,
    });
  }

  payments(): UnavailableDto {
    return {
      available: false,
      reason: "Payments are not recorded yet: the database has no payment, refund or payment-method data.",
    };
  }

  profit(): UnavailableDto {
    return {
      available: false,
      reason: "Profit needs product costs, shipping expenses, fees, discounts and refunds, none of which are stored yet.",
    };
  }
}

export const analyticsService = new AnalyticsService();
