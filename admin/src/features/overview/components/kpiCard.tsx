interface KpiCardProps {
  label: string;
  value: string | undefined;
  isLoading: boolean;
  isError: boolean;
  hint?: string;
}

export function KpiCard({ label, value, isLoading, isError, hint }: KpiCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900">
        {isLoading ? "…" : isError || value === undefined ? "—" : value}
      </p>
      {isError && <p className="mt-1 text-[11px] text-red-600">Couldn&apos;t load.</p>}
      {hint && !isError && <p className="mt-1 text-[11px] text-gray-400">{hint}</p>}
    </div>
  );
}