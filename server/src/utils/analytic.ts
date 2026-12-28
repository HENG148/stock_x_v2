import { Change, DateRange, PeriodTotals, TotalsRow } from "../modules/analytic/analytic.types";

const DAY_MS = 24 * 60 * 60 * 1000;

function toDate(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`);
}

function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addDays(iso: string, days: number): string {
  return toIso(new Date(toDate(iso).getTime() + days * DAY_MS));
}

export function inclusiveDays(range: DateRange): number {
  return Math.round((toDate(range.to).getTime() - toDate(range.from).getTime()) / DAY_MS) + 1;
}

function shiftYearBack(iso: string): string {
  const date = toDate(iso);
  const year = date.getUTCFullYear() - 1;
  const month = date.getUTCMonth();
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return toIso(new Date(Date.UTC(year, month, Math.min(date.getUTCDate(), lastDay))));
}

export type CompareMode = "none" | "previous_period" | "previous_year" | "custom";

export function resolvePreviousRange(
  range: DateRange,
  mode: CompareMode,
  custom?: DateRange,
): DateRange | null {
  switch (mode) {
    case "none":
      return null;
    case "custom":
      return custom ?? null;
    case "previous_year":
      return { from: shiftYearBack(range.from), to: shiftYearBack(range.to) };
    case "previous_period": {
      const length = inclusiveDays(range);
      const to = addDays(range.from, -1);
      return { from: addDays(to, -(length - 1)), to };
    }
  }
}

export function percentChange(current: number, previous: number): number | null {
  if (previous === 0) return null;
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

export function buildChange(current: number, previous: number, decimals: number): Change {
  return {
    amount: (current - previous).toFixed(decimals),
    percent: percentChange(current, previous),
  };
}

export function toPeriodTotals(row: TotalsRow): PeriodTotals {
  const aov = row.orders > 0 ? (Number(row.sales) / row.orders).toFixed(2) : null;
  return { sales: Number(row.sales).toFixed(2), orders: row.orders, units: row.units, aov };
}

export function shareOf(part: string, total: number): number {
  if (total <= 0) return 0;
  return Math.round((Number(part) / total) * 1000) / 10;
}