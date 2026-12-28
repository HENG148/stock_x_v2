import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { AnalyticsFilters, TopProductsQuery } from "../types";
import { analyticsService } from "../service/analytic.service";

export const analyticsKeys = {
  all: ["analytics"] as const,
  sales: (filters: AnalyticsFilters) => [...analyticsKeys.all, "sales", filters] as const,
  revenue: (filters: AnalyticsFilters) => [...analyticsKeys.all, "revenue", filters] as const,
  brands: (filters: AnalyticsFilters) => [...analyticsKeys.all, "brands", filters] as const,
  categories: (filters: AnalyticsFilters) => [...analyticsKeys.all, "categories", filters] as const,
  topProducts: (filters: AnalyticsFilters, table: TopProductsQuery) =>
    [...analyticsKeys.all, "top-products", filters, table] as const,
  payments: () => [...analyticsKeys.all, "payments"] as const,
  profit: () => [...analyticsKeys.all, "profit"] as const,
};

export const ANALYTIC_STALE_MS = 60_000;

export function useSale(filters: AnalyticsFilters) {
  return useQuery({
    queryKey: analyticsKeys.sales(filters),
    queryFn: () => analyticsService.sales(filters),
    staleTime: ANALYTIC_STALE_MS,
    placeholderData: keepPreviousData,
  })
}

export function useRevenue(filters: AnalyticsFilters) {
  return useQuery({
    queryKey: analyticsKeys.revenue(filters),
    queryFn: () => analyticsService.revenue(filters),
    staleTime: ANALYTIC_STALE_MS,
    placeholderData: keepPreviousData,
  })
}

export function useBrandBreakdown(filters: AnalyticsFilters) {
  return useQuery({
    queryKey: analyticsKeys.brands(filters),
    queryFn: () => analyticsService.brands(filters),
    staleTime: ANALYTIC_STALE_MS,
    placeholderData: keepPreviousData,
  });
}

export function useCategoryBreakdwn(filters: AnalyticsFilters) {
  return useQuery({
    queryKey: analyticsKeys.categories(filters),
    queryFn: () => analyticsService.categories(filters),
    staleTime: ANALYTIC_STALE_MS,
    placeholderData: keepPreviousData
  })
}

export function useTopProducts(filters: AnalyticsFilters, table: TopProductsQuery) {
  return useQuery({
    queryKey: analyticsKeys.topProducts(filters, table),
    queryFn: () => analyticsService.topProducts(filters, table),
    staleTime: ANALYTIC_STALE_MS,
    placeholderData: keepPreviousData
  })
}

export function usePayment() {
  return useQuery({
    queryKey: analyticsKeys.payments(),
    queryFn: analyticsService.payments,
    staleTime: Infinity
  })
}

export function useProfit() {
  return useQuery({
    queryKey: analyticsKeys.profit(),
    queryFn: analyticsService.profit,
    staleTime: Infinity
  })
}