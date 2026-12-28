"use client";

import { Area, CartesianGrid, ComposedChart, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AnalyticsFilters, Interval } from "../types";
import { useRevenue } from "../hooks/useAnalytic";
import { bucketLabel, formatMoney } from "@/src/utils/format";

const INTERVALS: { value: Interval; label: string }[] = [
  { value: "day", label: "Daily" },
  { value: "week", label: "Weekly" },
  { value: "month", label: "Monthly" },
  { value: "year", label: "Yearly" },
];

interface RevenueChartProps {
  filters: AnalyticsFilters;
  onIntervalChange: (interval: Interval) => void;
}

export function RevenueChart({ filters, onIntervalChange }: RevenueChartProps) {
  const { data, isLoading, isError, refetch } = useRevenue(filters);
  const hasPrevious = Boolean(data?.previousRange);
  const points = (data?.points ?? []).map((point) => ({
    label: bucketLabel(point.bucket, filters.interval),
    sales: Number(point.sales),
    previous: point.previousSales === null ? undefined : Number(point.previousSales),
  }));
  const isEmpty = points.every((point) => point.sales === 0 && !point.previous);

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-gray-900">Sales over time</h2>
        <div role="group" aria-label="Chart period" className="flex rounded-lg bg-gray-100 p-0.5">
          {INTERVALS.map((option) => (
            <button
              key={option.value}
              type="button"
              aria-pressed={filters.interval === option.value}
              onClick={() => onIntervalChange(option.value)}
              className={`rounded-md px-3 py-1 text-xs font-medium ${
                filters.interval === option.value ? "bg-white text-gray-900 shadow-sm" : "text-gray-500 hover:text-gray-900"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {isError ? (
        <div className="flex h-72 flex-col items-center justify-center gap-2 text-sm text-gray-500">
          <p>Couldn&apos;t load the chart.</p>
          <button type="button" onClick={() => void refetch()} className="font-medium text-gray-900 underline">
            Try again
          </button>
        </div>
      ) : isLoading ? (
        <div className="h-72 rounded-lg bg-gray-100" aria-hidden />
      ) : isEmpty ? (
        <div className="flex h-72 items-center justify-center text-sm text-gray-500">No sales in this period.</div>
      ) : (
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={points} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
              <CartesianGrid stroke="#e5e7eb" vertical={false} />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#6b7280" }} tickLine={false} axisLine={false} minTickGap={24} />
              <YAxis
                tick={{ fontSize: 11, fill: "#6b7280" }}
                tickLine={false}
                axisLine={false}
                width={56}
                tickFormatter={(value) => formatMoney(Number(value)).replace(".00", "")}
              />
              <Tooltip formatter={(value, name) => [formatMoney(Number(value)), name === "sales" ? "This period" : "Previous period"]} />
              <Area type="monotone" dataKey="sales" stroke="#111827" strokeWidth={2} fill="#111827" fillOpacity={0.06} />
              {hasPrevious && (
                <Line type="monotone" dataKey="previous" stroke="#9ca3af" strokeWidth={2} strokeDasharray="4 4" dot={false} />
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}