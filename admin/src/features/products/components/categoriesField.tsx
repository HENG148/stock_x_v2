"use client";

import { useMemo } from "react";
import { useCategories } from "../../categories/hooks/useCategories";

interface CategoryFieldsProps {
  categoryId: string;
  subcategoryId: string;
  error?: string;
  onChange: (key: "categoryId" | "subcategoryId", value: string) => void;
}

const SELECT =
  "mt-1 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-gray-900 disabled:bg-gray-50 disabled:text-gray-400";

export function CategoryFields({ categoryId, subcategoryId, error, onChange }: CategoryFieldsProps) {
  const { data = [], isLoading, isError } = useCategories();

  const parents = useMemo(() => data.filter((c) => !c.parentId), [data]);
  const children = useMemo(() => data.filter((c) => c.parentId === categoryId), [data, categoryId]);

  function pickParent(id: string) {
    onChange("categoryId", id);
    onChange("subcategoryId", "");
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <label className="block text-sm font-medium text-gray-700">
        Category
        <select
          className={SELECT}
          value={categoryId}
          disabled={isLoading || isError}
          onChange={(e) => pickParent(e.target.value)}
        >
          <option value="">{isLoading ? "Loading..." : "Select category"}</option>
          {parents.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-medium text-gray-700">
        Subcategory
        <select
          className={SELECT}
          value={subcategoryId}
          disabled={children.length === 0}
          onChange={(e) => onChange("subcategoryId", e.target.value)}
        >
          <option value="">{children.length === 0 ? "None" : "Select subcategory"}</option>
          {children.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </label>

      {isError && <p className="text-xs text-red-600 sm:col-span-2">Couldn&apos;t load categories.</p>}
      {error && <p className="text-xs text-red-600 sm:col-span-2">{error}</p>}
    </div>
  );
}