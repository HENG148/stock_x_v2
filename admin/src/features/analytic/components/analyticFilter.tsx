"use client";

import type { ReactNode } from "react";
import { useCategories } from "@/src/features/categories/hooks/useCategories";
import { BRANDS } from "@/src/features/products/constants";
import type { AnalyticsFilters as Filters, AnalyticsStatus, CompareMode } from "../types";
import { matchesPreset, presetFilters, PresetId, PRESETS, previousWindow, todayInPhnomPenh } from "@/src/utils/dataRange";

const CONTROL = "w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900";

const COMPARE_OPTIONS: { value: CompareMode; label: string }[] = [
  { value: "previous_period", label: "Previous period" },
  { value: "previous_year", label: "Same period last year" },
  { value: "custom", label: "Custom range" },
  { value: "none", label: "No comparison" },
];

const STATUS_OPTIONS: { value: AnalyticsStatus; label: string }[] = [
  { value: "paid", label: "Paid" },
  { value: "shipped", label: "Shipped" },
  { value: "completed", label: "Completed" },
];

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex min-w-36 flex-1 flex-col gap-1 text-xs font-medium text-gray-500">
      {label}
      {children}
    </label>
  );
}

interface AnalyticsFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  onExport: () => void;
  isExporting: boolean;
  exportError: string | null;
}

export function AnalyticsFilters({ filters, onChange, onExport, isExporting, exportError }: AnalyticsFiltersProps) {
  const categories = useCategories().data ?? [];
  const today = todayInPhnomPenh();
  const activePreset = PRESETS.find((preset) => matchesPreset(preset.id, filters, today))?.id ?? "custom";
  const parents = categories.filter((category) => !category.parentId);
  const update = (patch: Partial<Filters>) => onChange({ ...filters, ...patch });

  const setFrom = (from: string) => {
    if (from) update({ from, to: from > filters.to ? from : filters.to });
  };
  const setTo = (to: string) => {
    if (to) update({ to, from: to < filters.from ? to : filters.from });
  };
  const setCompare = (compare: CompareMode) =>
    update({ compare, ...(compare === "custom" ? previousWindow(filters.from, filters.to) : {}) });

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5" aria-label="Filters">
      <div className="flex flex-wrap items-end gap-4">
        <Field label="Date range">
          <select
            value={activePreset}
            onChange={(e) => {
              if (e.target.value !== "custom") update(presetFilters(e.target.value as PresetId, today));
            }}
            className={CONTROL}
          >
            {activePreset === "custom" && <option value="custom">Custom dates</option>}
            {PRESETS.map((preset) => (
              <option key={preset.id} value={preset.id}>{preset.label}</option>
            ))}
          </select>
        </Field>
        <Field label="From">
          <input type="date" value={filters.from} onChange={(e) => setFrom(e.target.value)} className={CONTROL} />
        </Field>
        <Field label="To">
          <input type="date" value={filters.to} onChange={(e) => setTo(e.target.value)} className={CONTROL} />
        </Field>
        <Field label="Compare with">
          <select value={filters.compare} onChange={(e) => setCompare(e.target.value as CompareMode)} className={CONTROL}>
            {COMPARE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </Field>
        {filters.compare === "custom" && (
          <>
            <Field label="Compare from">
              <input type="date" value={filters.compareFrom ?? ""} onChange={(e) => e.target.value && update({ compareFrom: e.target.value })} className={CONTROL} />
            </Field>
            <Field label="Compare to">
              <input type="date" value={filters.compareTo ?? ""} onChange={(e) => e.target.value && update({ compareTo: e.target.value })} className={CONTROL} />
            </Field>
          </>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-end gap-4">
        <Field label="Brand">
          <select value={filters.brand ?? ""} onChange={(e) => update({ brand: e.target.value || undefined })} className={CONTROL}>
            <option value="">All brands</option>
            {BRANDS.map((brand) => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </Field>
        <Field label="Category">
          <select value={filters.category ?? ""} onChange={(e) => update({ category: e.target.value || undefined })} className={CONTROL}>
            <option value="">All categories</option>
            {parents.map((parent) => (
              <optgroup key={parent.id} label={parent.name}>
                <option value={parent.slug}>All {parent.name}</option>
                {categories
                  .filter((category) => category.parentId === parent.id)
                  .map((child) => (
                    <option key={child.id} value={child.slug}>{child.name}</option>
                  ))}
              </optgroup>
            ))}
          </select>
        </Field>
        <Field label="Order status">
          <select value={filters.status ?? ""} onChange={(e) => update({ status: (e.target.value || undefined) as AnalyticsStatus | undefined })} className={CONTROL}>
            <option value="">Paid, shipped and completed</option>
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </Field>
        <button
          type="button"
          onClick={onExport}
          disabled={isExporting}
          className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700 disabled:opacity-50"
        >
          {isExporting ? "Preparing…" : "Export CSV"}
        </button>
      </div>
      {exportError && <p className="mt-3 text-xs text-red-600" role="alert">{exportError}</p>}
    </section>
  );
}