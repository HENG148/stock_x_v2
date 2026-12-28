export type CompareMode = "none" | "previous_period" | "previous_year" | "custom";
export type Interval = "day" | "week" | "month" | "year";
export type AnalyticsStatus = "paid" | "shipped" | "completed";
export type TopProductSort = "revenue" | "units" | "avgPrice";
export type SortOrder = "asc" | "desc";

export interface DateRange {
  from: string;
  to: string;
}

export interface AnalyticsFilters {
  from: string;
  to: string;
  compare: CompareMode;
  compareFrom?: string;
  compareTo?: string;
  brand?: string;
  category?: string;
  status?: AnalyticsStatus;
  interval: Interval;
}

export interface PeriodTotals {
  sales: string;
  orders: number;
  units: number;
  aov: string | null;
}

export interface Change {
  amount: string;
  percent: number | null;
}

export interface SalesData {
  range: DateRange;
  previousRange: DateRange | null;
  current: PeriodTotals;
  previous: PeriodTotals | null;
  change: {
    sales: Change;
    orders: Change;
    units: Change;
    aov: Change | null;
  } | null;
}

export interface RevenuePoint {
  bucket: string;
  sales: string;
  orders: number;
  previousSales: string | null;
}

export interface RevenueData {
  interval: Interval;
  range: DateRange;
  previousRange: DateRange | null;
  points: RevenuePoint[];
}

export interface BreakdownItem {
  name: string;
  sales: string;
  units: number;
  orders: number;
  share: number;
}

export interface TopProductItem {
  id: string;
  name: string;
  slug: string;
  brand: string | null;
  imageUrl: string | null;
  category: string | null;
  units: number;
  revenue: string;
  avgPrice: string | null;
}

export interface TopProductsQuery {
  page: number;
  limit: number;
  sortBy: TopProductSort;
  order: SortOrder;
}

export interface UnavailableData {
  available: false;
  reason: string;
}