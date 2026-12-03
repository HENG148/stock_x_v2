"use client"

import { useCategories } from "@/src/features/categories/hooks/useCategories";
import { SortSelect } from "@/src/features/products/components/sortSelect";
import { useProducts } from "@/src/features/products/hooks/useProducts";
import { browseParamsSchema } from "@/src/features/products/schemas";
import { ApiError } from "@/src/lib/api";
import { buildHref } from "@/src/utils/buildHref";
import { notFound, useParams, useRouter, useSearchParams } from "next/navigation";
import { BrowseSidebar } from "./browseSidebar";

export function BrowseView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { slug } = useParams<{ slug?: string }>();
  const params = browseParamsSchema.parse(Object.fromEntries(searchParams));
  const urlParams = Object.fromEntries([...searchParams].filter(([key]) => key !== "page"));
  const basePath = slug ? `/browse/${slug}` : "/browse";

  const products = useProducts({ ...params, category: slug });
  const categories = useCategories();
  const category = categories.data?.find((c) => c.slug === slug);

  if (slug && categories.isSuccess && !category) notFound();
  if (products.error) {
    if (products.error instanceof ApiError && products.error.status === 404) notFound();
    throw products.error;
  }

  const data = products.data;
  const total = data?.pagination?.total;
  const title = params.q ? `Result for "${params.q}"` : (category?.name ?? params.brand ?? params.section ?? "All products");

  return (
    <main className="mx-auto max-w-360 px-6 py-8">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <p className="mt-0.5 min-h-5 text-sm text-gray-500">
            {/* {data && `${data.pagination.total} ${data.pagination.total === 1 ? "product" : "products"}`} */}
            {total !== undefined && `${total} ${total === 1 ? "product" : "products"}`}
          </p>
        </div>
        <div className="md:hidden">
          <SortSelect
            value={params.sort}
            onChange={(sort) => router.push(buildHref(basePath, urlParams, { sort }))}
          />
        </div>
      </header>

      <div className="flex gap-8">
        <BrowseSidebar
          basePath={basePath}
          urlParams={urlParams}
          params={params}
          categories={categories.data ?? []}
          category={category}
          hasFilters={Boolean(params.q || params.brand || params.section || slug)}
        />
        <div className="min-w-0 flex-1">
          
        </div>
      </div>
    </main>
  )
}