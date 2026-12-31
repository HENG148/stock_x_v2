"use client"

import { useCategories } from "@/src/features/categories/hooks/useCategories";
import { SortDropdown } from "@/src/features/products/components/sortDropdown";
import { useProducts } from "@/src/features/products/hooks/useProducts";
import { browseParamsSchema, SORT_OPTIONS } from "@/src/features/products/schemas";
import { ApiError } from "@/src/lib/api";
import { buildHref } from "@/src/utils/buildHref";
import { notFound, useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import { BrowseSidebar } from "./browseSidebar";
import { ProductCard } from "@/src/features/products/components/productsCard";
import { Pagination } from "@/src/features/products/components/pagination";
import { PAGE_SIZE } from "@/src/features/products/services/products.service";
import { BrowseHero } from "./browseHero";
import { SearchToolbar } from "./searchToolbar";
import { BrowseToolbar } from "./browseToolbar";

export function BrowseView() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const pathname = usePathname();
  const raw = Object.fromEntries(searchParams)
  const { slug } = useParams<{ slug?: string }>()
  const params = browseParamsSchema.parse({ ...raw, q: raw.s ?? raw.q });
  // const params = browseParamsSchema.parse(Object.fromEntries(searchParams));
  const urlParams = Object.fromEntries([...searchParams].filter(([key]) => key !== "page"));
  // const basePath = slug ? `/browse/${slug}` : "/browse";
  const basePath = pathname === "/search" ? "/search" : slug ? `/browse/${slug}` : "/browse";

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
  // const title = params.q ? `Result for "${params.q}"` : (category?.name ?? params.brand ?? params.section ?? "All products");
  const title = category?.name ?? params.brand ?? params.section ?? "All products";
  const sortDropdown = (
    <SortDropdown
      value={params.sort}
      options={SORT_OPTIONS}
      onChange={(sort) => router.push(buildHref(basePath, urlParams, { sort }))}
    />
  )

  return (
    <main className="mx-auto max-w-360 px-5 py-8">
      {!params.q && <BrowseHero key={title} title={title} slug={slug} />}
      {/* <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-4"> */}
         {/* <BrowseHero title={title} key={title} slug={slug} /> */}
      {/* </div> */}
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
          {params.q ? (
            <SearchToolbar query={params.q} total={total} urlParams={urlParams} basePath={basePath}>
              {sortDropdown}
            </SearchToolbar>
          ) : (
              <BrowseToolbar title={title} total={total}>
                {sortDropdown}
              </BrowseToolbar>
          )}
          {/* <header className="mb-6 flex items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
              <p className="mt-0.5 min-h-5 text-sm text-gray-500">
                {total !== undefined && `${total} ${total === 1 ? "product" : "products"}`}
              </p>
            </div>
            <SortDropdown
              value={params.sort}
              options={SORT_OPTIONS}
              onChange={(sort) => router.push(buildHref(basePath, urlParams, { sort }))}
            />
          </header> */}

          {!data ? (
            <p className="text-sm text-gray-500">Loading products...</p>
          ) : data.items.length === 0 ? (
            <p className="text-sm text-gray-500">No products match these filters.</p>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
                {data.items.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              <Pagination
                page={params.page ?? 1}
                total={data.pagination.total}
                pageSize={PAGE_SIZE}
                hrefFor={(page) => buildHref(basePath, urlParams, { page: String(page) })}
              />
            </>
          )}
        </div>
      </div>
    </main>
  )
}