import { api, apiPage } from "@/src/lib/api";
import { AnalyticsFilters, BreakdownItem, RevenueData, SalesData, TopProductItem, TopProductsQuery, UnavailableData } from "../types";

const BASE = "/admin/analytic";

type Params = Record<string, string | number | undefined>;

function toQuery(params: Params): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") search.set(key, String(value));
  }
  return search.toString();
}

function scopeParams(filters: AnalyticsFilters): Params {
  const custom = filters.compare === "custom";
  return {
    from: filters.from,
    to: filters.to,
    compare: filters.compare,
    compareFrom: custom ? filters.compareFrom : undefined,
    compareTo: custom ? filters.compareTo : undefined,
    brand: filters.brand,
    category: filters.category,
    status: filters.status,
  };
}

export const analyticsService = {
  sales: (filters: AnalyticsFilters) =>
    api<SalesData>(`${BASE}/sales?${toQuery(scopeParams(filters))}`),

  revenue: (filters: AnalyticsFilters) =>
    api<RevenueData>(`${BASE}/revenue?${toQuery({ ...scopeParams(filters), interval: filters.interval })}`),

  brands: (filters: AnalyticsFilters) =>
    api<BreakdownItem[]>(`${BASE}/brands?${toQuery(scopeParams(filters))}`),

  categories: (filters: AnalyticsFilters) =>
    api<BreakdownItem[]>(`${BASE}/categories?${toQuery(scopeParams(filters))}`),

  topProducts: (filters: AnalyticsFilters, table: TopProductsQuery) =>
    apiPage<TopProductItem>(`${BASE}/top-products?${toQuery({ ...scopeParams(filters), ...table })}`),

  payments: () => api<UnavailableData>(`${BASE}/payments`),

  profit: () => api<UnavailableData>(`${BASE}/profit`),
};