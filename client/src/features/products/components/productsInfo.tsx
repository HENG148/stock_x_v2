import { formatPrice } from "@/src/utils/buildHref";
import { ProductDetailData } from "../details.types";
import { ACCORDION_ITEMS } from "../types";

export function ProductSpecs({ product }: { product: ProductDetailData }) {
  const rows = [
    { label: "Brand", value: product.brand },
    { label: "Category", value: product.category?.name },
    { label: "Retail price", value: formatPrice(product.retailPrice) },
    { label: "SKU", value: product.sku },
    { label: "Condition", value: "New" },
  ];

  return (
    <dl className="space-y-4">
      {rows.map((row) => (
        <div key={row.label} className="flex gap-6 border-b border-gray-50 pb-3">
          <dt className="w-44 shrink-0 text-sm text-gray-500">{row.label}</dt>
          <dd className="text-sm font-semibold text-gray-900">{row.value || "—"}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ProductInfoAccordion() {
  return (
    <div className="divide-y divide-gray-100 border-t border-gray-100">
      {ACCORDION_ITEMS.map((item) => (
        <details key={item.label} className="group cursor-pointer py-4">
          <summary className="flex list-none items-center justify-between">
            <div className="flex items-center gap-2">
              <span aria-hidden>{item.icon}</span>
              <span className="text-sm font-semibold text-gray-800">{item.label}</span>
              {item.sub && <span className="text-xs text-gray-400">{item.sub}</span>}
            </div>
            <svg
              aria-hidden
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#999"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform group-open:rotate-180"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </summary>
          <p className="mt-3 pl-6 text-sm leading-relaxed text-gray-500">{item.text}</p>
        </details>
      ))}
    </div>
  );
}