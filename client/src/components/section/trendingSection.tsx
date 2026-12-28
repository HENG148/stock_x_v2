"use client";

import { ProductRow } from "@/src/features/products/components/productsRow";
import RecommendLayout from "../layout/product/productSectionLayout";
import { useTrendingProducts } from "@/src/features/products/hooks/useTrendingPorduct";

export default function Trending() {
  const { data, isLoading, isError } = useTrendingProducts();

  const hasMore = (data?.pagination.total ?? 0) > (data?.items.length ?? 0);

  return (
    <RecommendLayout
      title="Trending"
      tooltip="Most viewed and most purchased products right now"
      seeAllHref={hasMore ? "/browse?section=trending" : undefined}
    >
      {isLoading && <p className="text-sm text-gray-500">Loading trending...</p>}
      {isError && <p className="text-sm text-red-600">Could not load trending products.</p>}
      {data && data.items.length === 0 && (
        <p className="text-sm text-gray-500">No trending products yet.</p>
      )}
      {data && data.items.length > 0 && <ProductRow products={data.items} />}
    </RecommendLayout>
  );
}