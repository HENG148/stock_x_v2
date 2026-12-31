"use client"

import { useTrendingSneaker } from "@/src/features/products/hooks/useTrendingSneaker";
import ProductsSectionLayout from "../layout/product/productSectionLayout";
import { QueryState } from "../queryState";
import { ProductRow } from "@/src/features/products/components/productsRow";

export default function TrendingSneaker() {
  const { data, isLoading, isError } = useTrendingSneaker();
  const hasMore = (data?.pagination.total ?? 0) > (data?.items.length ?? 0);
  return (
    <ProductsSectionLayout
      title="Trending Sneakers"
      tooltip="New Arrived product are fresh to the stockX marketplace and getting attention."
      seeAllHref={hasMore ? "/browse?section=trending_sneakers" : undefined}
    >
      {isLoading && <p className="text-sm text-gray-500">Loading</p>}
      {isError && <p className="text-sm text-red-600">Could not load a trending sneakers.</p>}
      {data && data.items.length > 0 && <ProductRow products={data.items} />}
      </ProductsSectionLayout>
  )
}