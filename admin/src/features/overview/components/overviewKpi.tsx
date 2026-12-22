"use client";

import { useOverview } from "../hooks/useOverview";
import { KpiCard } from "./kpiCard";

const MONEY = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const NUMBER = new Intl.NumberFormat("en-US");

function monthLabel(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "Asia/Phnom_Penh",
  });
}

export function OverviewKpi() {
  const { data, isLoading, isError } = useOverview();
  const state = { isLoading, isError };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <KpiCard
        label="Revenue"
        value={data ? MONEY.format(Number(data.revenue.amount)) : undefined}
        hint={data ? `${monthLabel(data.revenue.periodStart)} · resets monthly` : undefined}
        {...state}
      />
      <KpiCard
        label="Orders"
        value={data ? NUMBER.format(data.orders) : undefined}
        hint="All orders except cancelled"
        {...state}
      />
      <KpiCard label="Products" value={data ? NUMBER.format(data.products) : undefined} {...state} />
      <KpiCard label="Customers" value={data ? NUMBER.format(data.customers) : undefined} {...state} />
    </div>
  );
}