"use client"

import { useFeaturedApparel } from "@/src/features/products/hooks/useFeaturedApparel";
import ProductsSectionLayout from "../layout/product/productSectionLayout";
import { ProductRow } from "@/src/features/products/components/productsRow";

export default function FeaturedApparel() {
  const { data, isLoading, isError } = useFeaturedApparel();
  const hadMore = (data?.pagination.total ?? 0) > (data?.items.length ?? 0);
  return (
    <ProductsSectionLayout
      title="Featured Apparel"
      tooltip="New Arrived product are fresh to the stockX marketplace and getting attention."
      seeAllHref={hadMore ? "/browse?section=new-arrived" : undefined}
    >
      {isLoading && <p className="text-sm text-gray-500">Loading</p>}
      {isError && <p className="text-sm text-red-600">Could not load a new arrived products.</p>}
      {data && data?.items.length > 0 && <ProductRow products={data?.items} />}
    </ProductsSectionLayout>
  )
}