import { AnalyticsFilters } from "../features/analytic/types";

export const PRESETS = [
  { id: "last30", label: "Last 30 days" },
  { id: "today", label: "Today vs yesterday" },
  { id: "week", label: "This week vs last week" },
  { id: "month", label: "This month vs last month" },
  { id: "year", label: "This year vs last year" }
] as const

export type PresetId = (typeof PRESETS)[number]["id"];
type RangeFilters = Pick<AnalyticsFilters, "from" | "to" | "compare" | "compareFrom" | "compareTo">;

const DAY_MS = 24 * 60 * 60 * 1000;
const TIME_ZONE = "Asia/Phnom_Penh";

function utcDate(iso: string): Date {
  return new Date( `${iso}T00:00:00Z`)
};

function toIso(date: Date): string {
  return date.toISOString().slice(0, 10)
}

export function addDays(iso: string, days: number): string {
  return toIso(new Date(utcDate(iso).getTime() + days * DAY_MS));
}

function shiftMonths(iso: string, months: number): string {
  const date = utcDate(iso);
  const target = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + months, 1));
  const lastDay = new Date(Date.UTC(target.getUTCFullYear(), target.getMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(date.getUTCDate(), lastDay));
  return toIso(target);
}

function startOfWeek(iso: string): string {
  const weekday = (utcDate(iso).getUTCDay() + 6) % 7;
  return addDays(iso, -weekday);
}

export function todayInPhnomPenh(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(now);
}

export function presetFilters(id: PresetId, today: string): RangeFilters {
  switch (id) {
    case "today":
      return { from: today, to: today, compare: "custom", compareFrom: addDays(today, -1), compareTo: addDays(today, -1) };
    case "week": {
      const from = startOfWeek(today);
      return { from, to: today, compare: "custom", compareFrom: addDays(from, -7), compareTo: addDays(today, -7) };
    }
    case "month": {
      const from = `${today.slice(0, 7)}-01`;
      return { from, to: today, compare: "custom", compareFrom: shiftMonths(from, -1), compareTo: shiftMonths(today, -1) };
    }
    case "year": {
      const from = `${today.slice(0, 4)}-01-01`;
      return { from, to: today, compare: "custom", compareFrom: shiftMonths(from, -12), compareTo: shiftMonths(today, -12) };
    }
    case "last30":
      return { from: addDays(today, -29), to: today, compare: "previous_period" };
  }
}

export function defaultFilters(): AnalyticsFilters {
  return { ...presetFilters("last30", todayInPhnomPenh()), interval: "day" };
}

export function previousWindow(from: string, to: string): Pick<AnalyticsFilters, "compareFrom" | "compareTo"> {
  const length = Math.round((utcDate(to).getTime() - utcDate(from).getTime()) / DAY_MS) + 1;
  const compareTo = addDays(from, -1);
  return { compareFrom: addDays(compareTo, -(length - 1)), compareTo };
}

export function matchesPreset(id: PresetId, filters: AnalyticsFilters, today: string): boolean {
  const preset = presetFilters(id, today);
  return (
    preset.from === filters.from &&
    preset.to === filters.to &&
    preset.compare === filters.compare &&
    preset.compareFrom === filters.compareFrom &&
    preset.compareTo === filters.compareTo
  );
}
