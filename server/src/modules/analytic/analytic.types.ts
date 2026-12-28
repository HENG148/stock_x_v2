export interface DateRange {
  from: string;
  to: string;
}

export interface ScopeFilter {
  brand?: string;
  category?: string;
  status?: "paid" | "shipped" | "completed";
}

export type Interval = "day" | "week" | "month" | "year";

export type TotalsRow = {
  sales: string;
  orders: number;
  units: number;
};

export type SeriesRow = {
  bucket: string;
  sales: string;
  orders: number;
};

export type BreakdownRow = {
  name: string;
  sales: string;
  units: number;
  orders: number;
};

export type TopProductRow = {
  id: string;
  name: string;
  slug: string;
  brand: string | null;
  imageUrl: string | null;
  category: string | null;
  units: number;
  revenue: string;
  avgPrice: string | null;
};

export interface TopProductsPage {
  items: TopProductRow[];
  total: number;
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

export interface SalesDto {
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

export interface RevenueDto {
  interval: Interval;
  range: DateRange;
  previousRange: DateRange | null;
  points: RevenuePoint[];
}

export type BreakdownItem = BreakdownRow & { share: number };

export interface UnavailableDto {
  available: false;
  reason: string;
}