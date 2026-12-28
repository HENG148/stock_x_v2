import { AnalyticsFilters, BreakdownItem, RevenueData, SalesData, TopProductItem } from "../features/analytic/types";

export interface ReportData {
  filters: AnalyticsFilters,
  sales: SalesData,
  revenue: RevenueData,
  brands: BreakdownItem[],
  categories: BreakdownItem[];
  topProducts: TopProductItem[];
}

const NUMERIC = /^-?\d+(\.\d+)?$/;

function cell(value: string | number | null | undefined): string {
  let text = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@]/.test(text) && !NUMERIC.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function row(values: (string | number | null | undefined)[]): string {
  return values.map(cell).join(",");
}

export function buildReportCsv({ filters, sales, revenue, brands, categories, topProducts }: ReportData): string {
  const lines: string[] = [];
  const previous = sales.previous;
  const change = sales.change;

  lines.push(row(["Revenue analytics report"]));
  lines.push(row(["Period", `${sales.range.from} to ${sales.range.to}`]));
  if (sales.previousRange) lines.push(row(["Compared with", `${sales.previousRange.from} to ${sales.previousRange.to}`]));
  lines.push(row(["Brand filter", filters.brand ?? "All"]));
  lines.push(row(["Category filter", filters.category ?? "All"]));
  lines.push(row(["Status filter", filters.status ?? "Paid, shipped and completed"]));
  lines.push("");

  lines.push(row(["Summary", "Current", "Previous", "Change", "Change %"]));
  lines.push(row(["Sales", sales.current.sales, previous?.sales, change?.sales.amount, change?.sales.percent]));
  lines.push(row(["Orders", sales.current.orders, previous?.orders, change?.orders.amount, change?.orders.percent]));
  lines.push(row(["Units", sales.current.units, previous?.units, change?.units.amount, change?.units.percent]));
  lines.push(row(["Average order value", sales.current.aov, previous?.aov, change?.aov?.amount, change?.aov?.percent]));
  lines.push("");

  lines.push(row([`Sales by ${revenue.interval}`, "Sales", "Orders", "Previous period sales"]));
  for (const point of revenue.points) lines.push(row([point.bucket, point.sales, point.orders, point.previousSales]));
  lines.push("");

  for (const [title, items] of [["Brand", brands], ["Category", categories]] as const) {
    lines.push(row([title, "Sales", "Share %", "Units", "Orders"]));
    for (const item of items) lines.push(row([item.name, item.sales, item.share, item.units, item.orders]));
    lines.push("");
  }

  lines.push(row(["Top products", "Brand", "Category", "Units", "Revenue", "Average price"]));
  for (const product of topProducts) {
    lines.push(row([product.name, product.brand, product.category, product.units, product.revenue, product.avgPrice]));
  }
  return lines.join("\r\n");
}

export function downloadCsv(filename: string, csv: string): void {
  const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}