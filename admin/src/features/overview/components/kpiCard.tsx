import type { ReactNode } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";

export interface KpiChange {
  percent: number | null;
  compareLabel: string;
}

interface KpiCardProps {
  label: string;
  value: string | undefined;
  isLoading: boolean;
  isError: boolean;
  hint?: string;
  icon?: ReactNode;
  change?: KpiChange | null;
}

function ChangeLine({ change }: { change: KpiChange }) {
  if (change.percent === null) {
    return <p className="mt-1 text-[11px] text-gray-400">No sales in {change.compareLabel.replace("vs ", "")}</p>;
  }
  const rising = change.percent > 0;
  const falling = change.percent < 0;
  const tone = rising ? "text-green-600" : falling ? "text-red-600" : "text-gray-500";
  const Icon = falling ? TrendingDown : TrendingUp;
  return (
    <p className={`mt-1 flex items-center gap-1 text-[11px] font-medium ${tone}`}>
      {(rising || falling) && <Icon className="h-3.5 w-3.5" aria-hidden />}
      {rising ? "+" : ""}
      {change.percent.toFixed(1)}%
      <span className="font-normal text-gray-400">{change.compareLabel}</span>
    </p>
  );
}

export function KpiCard({ label, value, isLoading, isError, hint, icon, change }: KpiCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-xs font-medium text-gray-500">{label}</p>
        {icon && <span className="text-gray-400">{icon}</span>}
      </div>
      <p className="mt-2 text-3xl font-bold text-gray-900">
        {isLoading ? "…" : isError || value === undefined ? "—" : value}
      </p>
      {isError && <p className="mt-1 text-[11px] text-red-600">Couldn&apos;t load.</p>}
      {!isError && change && <ChangeLine change={change} />}
      {hint && !isError && <p className="mt-1 text-[11px] text-gray-400">{hint}</p>}
    </div>
  );
}