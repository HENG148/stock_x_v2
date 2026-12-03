import { BrowseParams, SORT_OPTIONS, sortSchema } from "../schemas";

interface SortSelectProps {
  value: BrowseParams["sort"];
  onChange: (value: BrowseParams["sort"]) => void;
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <select
      aria-label="Sort"
      value={value}
      onChange={(e) => onChange(sortSchema.parse(e.target.value))}
      className="rounded-md border-gray-300 bg-white px-2 py-1.5 text-sm text-gray-900"
    >
      {SORT_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
      </select>
  )
}