import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { AnalyticsFilters, TopProductsQuery } from "../types";
import { ANALYTIC_STALE_MS, analyticsKeys } from "./useAnalytic";
import { analyticsService } from "../service/analytic.service";
import { buildReportCsv, downloadCsv } from "@/src/utils/exportReport";

const EXPORT_TOP_PRODUCTS: TopProductsQuery = { page: 1, limit: 100, sortBy: "revenue", order: "desc" };

export function useExportReport(filters: AnalyticsFilters) {
  const queryClient = useQueryClient();
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const exportCsv = async () => {
    setIsExporting(true);
    setError(null);
    const options = { staleTime: ANALYTIC_STALE_MS };
    try {
      const [sales, revenue, brands, categories, top] = await Promise.all([
        queryClient.fetchQuery({ queryKey: analyticsKeys.sales(filters), queryFn: () => analyticsService.sales(filters), ...options }),
        queryClient.fetchQuery({ queryKey: analyticsKeys.revenue(filters), queryFn: () => analyticsService.revenue(filters), ...options }),
        queryClient.fetchQuery({ queryKey: analyticsKeys.brands(filters), queryFn: () => analyticsService.brands(filters), ...options }),
        queryClient.fetchQuery({ queryKey: analyticsKeys.categories(filters), queryFn: () => analyticsService.categories(filters), ...options }),
        queryClient.fetchQuery({
          queryKey: analyticsKeys.topProducts(filters, EXPORT_TOP_PRODUCTS),
          queryFn: () => analyticsService.topProducts(filters, EXPORT_TOP_PRODUCTS),
          ...options,
        }),
      ]);
      const csv = buildReportCsv({ filters, sales, revenue, brands, categories, topProducts: top.items });
      downloadCsv(`sales-report-${filters.from}-to-${filters.to}.csv`, csv);
    } catch {
      setError("Couldn't build the report. Try again.");
    } finally {
      setIsExporting(false);
    }
  };

  return { exportCsv, isExporting, error };
}