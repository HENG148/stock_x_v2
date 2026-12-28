"use client"

import { defaultFilters } from "@/src/utils/dataRange";
import { AnalyticsFilters as Filters } from "../types";
import { useState } from "react";
import { useBrandBreakdown, useCategoryBreakdwn, usePayment, useProfit } from "../hooks/useAnalytic";
import { useExportReport } from "../hooks/useExportReports";
import { AnalyticsFilters } from "./analyticFilter";
import { SalesKpis } from "./saleKpi";
import { RevenueChart } from "./revenueChart";
import { BreakdownCard } from "./breakdownCard";
import { TopProductsTable } from "./topProductsTable";
import { UnavailablePanel } from "./unavailablePanel";

export function AnalyticView() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const brands = useBrandBreakdown(filters)
  const categories = useCategoryBreakdwn(filters);
  const payments = usePayment();
  const profit = useProfit();
  const { exportCsv, isExporting, error } = useExportReport(filters); 
  const tableKey = [filters.from, filters.to, filters.brand, filters.category, filters.status].join("|");

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Revenue analytics</h1>
        <p className="mt-1 text-sm text-gray-500">
          Sales from paid, shipped and completed orders. Pending and cancalled orders are not counted.
        </p>
      </header>

      <AnalyticsFilters
        filters={filters}
        onChange={setFilters}
        onExport={() => void exportCsv()}
        isExporting={isExporting}
        exportError={error}
      />
      <SalesKpis filters={filters} />
      <RevenueChart
        filters={filters}
        onIntervalChange={(interval) => setInterval((current) => ({
          ...current, interval
        }))}
      />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <BreakdownCard
          title="Sales by brand"
          data={brands.data}
          isLoading={brands.isLoading}
          isError={brands.isError}
        />
        <BreakdownCard
          title="Sales by category"
          data={categories.data}
          isLoading={categories.isLoading}
          isError={categories.isError}
        />
      </div>
      <TopProductsTable
        key={tableKey}
        filters={filters}
      />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <UnavailablePanel
          title="Payments"
          reason={payments.data?.reason} 
          isLoading={payments.isLoading}
          isError={payments.isError}
        />
        <UnavailablePanel
          title="Profit and expenses"
          reason={profit.data?.reason}
          isLoading={profit.isLoading}
          isError={profit.isError}
        />
      </div>
    </div>
  )
}