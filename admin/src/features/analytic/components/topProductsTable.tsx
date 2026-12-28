"use client";

import { useState } from "react";
import type { AnalyticsFilters, TopProductSort, TopProductsQuery } from "../types";
import { formatMoney, formatNumber } from "@/src/utils/format";
import { useTopProducts } from "../hooks/useAnalytic";

const PAGE_SIZE = 10;

const SORTABLE: { field: TopProductSort; label: string }[] = [
  { field: "units", label: "Units sold" },
  { field: "revenue", label: "Revenue" },
  { field: "avgPrice", label: "Avg. price" },
];

interface TopProductsTableProps {
  filters: AnalyticsFilters;
}

export function TopProductsTable({ filters }: TopProductsTableProps) {
  const [table, setTable] = useState<TopProductsQuery>({ page: 1, limit: PAGE_SIZE, sortBy: "revenue", order: "desc" });
  const { data, isLoading, isError } = useTopProducts(filters, table);
  const totalPages = data ? Math.max(1, Math.ceil(data.pagination.total / table.limit)) : 1;
  const offset = (table.page - 1) * table.limit;

  const sortBy = (field: TopProductSort) =>
    setTable((current) => ({
      ...current,
      page: 1,
      sortBy: field,
      order: current.sortBy === field && current.order === "desc" ? "asc" : "desc",
    }));

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5">
      <h2 className="mb-4 text-sm font-semibold text-gray-900">Top products by sales</h2>
      {isError ? (
        <p className="py-10 text-center text-sm text-gray-500">Couldn&apos;t load this table.</p>
      ) : isLoading ? (
        <div className="h-64 rounded-lg bg-gray-100" aria-hidden />
      ) : !data || data.items.length === 0 ? (
        <p className="py-10 text-center text-sm text-gray-500">No products sold in this period.</p>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-176 text-left text-sm">
              <thead className="text-xs text-gray-500">
                <tr>
                  <th className="w-10 py-2 font-medium">#</th>
                  <th className="py-2 font-medium">Product</th>
                  <th className="py-2 font-medium">Brand</th>
                  <th className="py-2 font-medium">Category</th>
                  {SORTABLE.map(({ field, label }) => (
                    <th
                      key={field}
                      className="py-2 text-right font-medium"
                      aria-sort={table.sortBy === field ? (table.order === "asc" ? "ascending" : "descending") : "none"}
                    >
                      <button type="button" onClick={() => sortBy(field)} className="font-medium hover:text-gray-900">
                        {label}
                        {table.sortBy === field && (table.order === "asc" ? " ↑" : " ↓")}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-gray-900">
                {data.items.map((product, index) => (
                  <tr key={product.id} className="border-t border-gray-100">
                    <td className="py-2 text-gray-500">{offset + index + 1}</td>
                    <td className="py-2">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-gray-50">
                          {product.imageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={product.imageUrl} alt="" loading="lazy" className="h-full w-full object-contain p-1" />
                          ) : null}
                        </div>
                        <span className="line-clamp-2 font-medium">{product.name}</span>
                      </div>
                    </td>
                    <td className="py-2 text-gray-600">{product.brand ?? "—"}</td>
                    <td className="py-2 text-gray-600">{product.category ?? "—"}</td>
                    <td className="py-2 text-right">{formatNumber(product.units)}</td>
                    <td className="py-2 text-right font-medium">{formatMoney(product.revenue)}</td>
                    <td className="py-2 text-right">{product.avgPrice ? formatMoney(product.avgPrice) : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
            <span>
              Page {table.page} of {totalPages} · {formatNumber(data.pagination.total)} products
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={table.page <= 1}
                onClick={() => setTable((current) => ({ ...current, page: current.page - 1 }))}
                className="rounded-lg border border-gray-200 px-3 py-1.5 font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={table.page >= totalPages}
                onClick={() => setTable((current) => ({ ...current, page: current.page + 1 }))}
                className="rounded-lg border border-gray-200 px-3 py-1.5 font-medium text-gray-700 hover:bg-gray-100 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}