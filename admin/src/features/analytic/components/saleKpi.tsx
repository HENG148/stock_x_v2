"use client";

import { DollarSign, Receipt, RotateCcw, ShoppingBag, Wallet, Scale } from "lucide-react";
import { KpiCard, type KpiChange } from "@/src/features/overview/components/kpiCard";
import type { AnalyticsFilters, Change } from "../types";
import { formatMoney, formatNumber, formatRange } from "@/src/utils/format";
import { useSale } from "../hooks/useAnalytic";

interface SalesKpisProps {
  filters: AnalyticsFilters;
}

const ICON = "h-4 w-4";

export function SalesKpis({ filters }: SalesKpisProps) {
  const { data, isLoading, isError } = useSale(filters);
  const state = { isLoading, isError };
  const compareLabel = data?.previousRange ? `vs ${formatRange(data.previousRange)}` : "";
  const changeOf = (change: Change | null | undefined): KpiChange | null =>
    change ? { percent: change.percent, compareLabel } : null;
  const unavailable = { value: "—", isLoading: false, isError: false };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <KpiCard
        label="Gross sales"
        value={data ? formatMoney(data.current.sales) : undefined}
        icon={<DollarSign className={ICON} aria-hidden />}
        change={changeOf(data?.change?.sales)}
        hint="Paid, shipped and completed orders"
        {...state}
      />
      <KpiCard
        label="Net revenue"
        icon={<Scale className={ICON} aria-hidden />}
        hint="Needs refund and discount data, which isn't recorded yet"
        {...unavailable}
      />
      <KpiCard
        label="Total orders"
        value={data ? formatNumber(data.current.orders) : undefined}
        icon={<ShoppingBag className={ICON} aria-hidden />}
        change={changeOf(data?.change?.orders)}
        hint={data ? `${formatNumber(data.current.units)} units sold` : undefined}
        {...state}
      />
      <KpiCard
        label="Average order value"
        value={data ? (data.current.aov ? formatMoney(data.current.aov) : "—") : undefined}
        icon={<Receipt className={ICON} aria-hidden />}
        change={changeOf(data?.change?.aov)}
        {...state}
      />
      <KpiCard
        label="Total refunds"
        icon={<RotateCcw className={ICON} aria-hidden />}
        hint="Refunds aren't recorded yet"
        {...unavailable}
      />
      <KpiCard
        label="Net profit"
        icon={<Wallet className={ICON} aria-hidden />}
        hint="Needs product costs and expenses, which aren't recorded yet"
        {...unavailable}
      />
    </div>
  );
}