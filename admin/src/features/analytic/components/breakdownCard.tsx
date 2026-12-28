"use client";

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { BreakdownItem } from "../types";
import { formatMoney, formatNumber } from "@/src/utils/format";

interface BreakdownCardProps {
  title: string;
  data: BreakdownItem[] | undefined;
  isLoading: boolean;
  isError: boolean;
}

const CHART_ROWS = 8;

export function BreakdownCard({ title, data, isLoading, isError }: BreakdownCardProps) {
  const chartData = (data ?? []).slice(0, CHART_ROWS).map((item) => ({ name: item.name, sales: Number(item.sales) }));

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="mb-4 text-sm font-semibold text-gray-900">{title}</h2>
      {isError ? (
        <p className="py-10 text-center text-sm text-gray-500">Couldn&apos;t load this section.</p>
      ) : isLoading ? (
        <div className="h-64 rounded-lg bg-gray-100" aria-hidden />
      ) : !data || data.length === 0 ? (
        <p className="py-10 text-center text-sm text-gray-500">No sales in this period.</p>
      ) : (
        <>
          <div className="w-full" style={{ height: chartData.length * 36 + 16 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 8, bottom: 0, left: 0 }}>
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={96}
                  tick={{ fontSize: 12, fill: "#374151" }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip formatter={(value) => formatMoney(Number(value))} cursor={{ fill: "#f3f4f6" }} />
                <Bar dataKey="sales" fill="#111827" radius={[0, 4, 4, 0]} barSize={16} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-gray-500">
                <tr>
                  <th className="py-1.5 font-medium">Name</th>
                  <th className="py-1.5 text-right font-medium">Sales</th>
                  <th className="py-1.5 text-right font-medium">Share</th>
                  <th className="py-1.5 text-right font-medium">Units</th>
                  <th className="py-1.5 text-right font-medium">Orders</th>
                </tr>
              </thead>
              <tbody className="text-gray-900">
                {data.map((item) => (
                  <tr key={item.name} className="border-t border-gray-100">
                    <td className="py-1.5">{item.name}</td>
                    <td className="py-1.5 text-right">{formatMoney(item.sales)}</td>
                    <td className="py-1.5 text-right">{item.share.toFixed(1)}%</td>
                    <td className="py-1.5 text-right">{formatNumber(item.units)}</td>
                    <td className="py-1.5 text-right">{formatNumber(item.orders)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}