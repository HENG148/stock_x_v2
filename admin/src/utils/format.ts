import { DateRange, Interval } from "../features/analytic/types";

const MONEY = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const NUMBER = new Intl.NumberFormat("en-US");

export function formatMoney(value: string | number): string {
  return MONEY.format(Number(value));
}

export function formatNumber(value: number): string {
  return NUMBER.format(value);
}

export function formatPercent(value: number | number): string {
  if (value === null) return "-";
  return `${value > 0 ? "+" : ""}${value.toFixed(1)}%`
}

function utcDate(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`)
}

export function formatDay(iso: string): string {
  return utcDate(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC"
  });
}

export function formatRange(range: DateRange): string {
  return range.from === range.to ? formatDay(range.from) : `${formatDay(range.from)} - ${formatDay(range.to)}`
}

export function bucketLabel(bucket: string, interval: Interval): string {
  const date = utcDate(bucket);
  switch (interval) {
    case "day":
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      });
    case "week":
      return `Week of ${date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        timeZone: "UTC"
      })}`;
    case "month":
      return date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      });
    case "year":
      return String(date.getUTCFullYear());
  }
}