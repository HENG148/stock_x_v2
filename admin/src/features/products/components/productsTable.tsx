"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { errorMessage } from "@/src/lib/api";
import { formatPrice } from "@/src/utils/formatPrice";
import { SECTION_INFO, type ProductSection } from "../constants";
import type { Product } from "../types";
import { useAdminProducts } from "../hooks/useAdminProduct";

function sectionLabel(section: string): string {
  return section in SECTION_INFO ? SECTION_INFO[section as ProductSection].label : section;
}

function featuredLabel(product: Product): string {
  if (!product.isFeatured) return "Not featured";
  if (!product.featuredUntil) return "Featured";
  const until = new Date(product.featuredUntil);
  if (until.getTime() <= Date.now()) return "Expired";
  return `Until ${until.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;
}

export function ProductsTable() {
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, error, isFetching } = useAdminProducts({
    search: search || undefined,
    page,
  });

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSearch(draft.trim());
    setPage(1);
  }

  return (
    <div className="space-y-4">
      <form onSubmit={submit} className="flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Search by name, brand or SKU"
          aria-label="Search products"
          className="w-full max-w-sm rounded-lg border border-gray-200 px-3 py-2 text-sm outline-none focus:border-gray-900"
        />
        <button type="submit" className="cursor-pointer rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-700">
          Search
        </button>
      </form>

      {isLoading && <p className="text-sm text-gray-500">Loading products...</p>}
      {isError && <p role="alert" className="text-sm text-red-600">{errorMessage(error)}</p>}
      {data && data.items.length === 0 && (
        <p className="text-sm text-gray-500">
          {search ? "No products match your search." : "No products yet."}{" "}
          <Link href="/products/new" className="font-semibold text-gray-900 underline">Add the first one</Link>
        </p>
      )}

      {data && data.items.length > 0 && (
        <div className={`overflow-x-auto rounded-xl border border-gray-100 bg-white ${isFetching ? "opacity-70" : ""}`}>
          <table className="w-full text-left text-sm">
            <thead className="border-b border-gray-100 text-xs text-gray-500">
              <tr>
                <th className="px-4 py-3 font-semibold">Product</th>
                <th className="px-4 py-3 font-semibold">Category</th>
                <th className="px-4 py-3 font-semibold">Retail price</th>
                <th className="px-4 py-3 font-semibold">Section</th>
                <th className="px-4 py-3 font-semibold">Featured</th>
                <th className="px-4 py-3 font-semibold"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((product) => (
                <tr key={product.id} className="border-b border-gray-50 last:border-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {product.imageUrl ? (
                        <Image unoptimized src={product.imageUrl} alt="" width={40} height={40} className="h-10 w-10 rounded object-cover" />
                      ) : (
                        <div aria-hidden className="h-10 w-10 rounded bg-gray-100" />
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-medium text-gray-900">{product.name}</p>
                        <p className="truncate text-xs text-gray-500">{[product.brand, product.sku].filter(Boolean).join(" · ")}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-700">{product.category?.name ?? "—"}</td>
                  <td className="px-4 py-3 text-gray-900">{formatPrice(product.retailPrice)}</td>
                  <td className="px-4 py-3 text-gray-700">{sectionLabel(product.section)}</td>
                  <td className="px-4 py-3 text-gray-700">{featuredLabel(product)}</td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/products/${product.slug}/edit`} className="font-semibold text-gray-900 underline">
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data && data.pagination.totalPages > 1 && (
        <div className="flex items-center gap-3 text-sm text-gray-600">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="cursor-pointer rounded-lg border border-gray-200 px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <span>Page {data.pagination.page} of {data.pagination.totalPages}</span>
          <button
            type="button"
            disabled={page >= data.pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="cursor-pointer rounded-lg border border-gray-200 px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}