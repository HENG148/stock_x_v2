"use client"

import { useNewArrivedProduct } from "@/src/features/products/hooks/useNewArrivedProducts";
import RecommendLayout from "../layout/product/productSectionLayout";
import { ProductRow } from "@/src/features/products/components/productsRow";

export default function NewArrived() {
  const { data, isLoading, isError } = useNewArrivedProduct();
  const hadMore = (data?.pagination.total ?? 0) > (data?.items.length ?? 0);
  return (
    <RecommendLayout
      title="New Arrived"
      tooltip="New Arrived product are fresh to the stockX marketplace and getting attention."
      seeAllHref={hadMore ? "/browse?section=new-arrived" : undefined}
    >
      {isLoading && <p className="text-sm text-gray-500">Loading</p>}
      {isError && <p className="text-sm text-red-600">Could not load a new arrived products.</p>}
      {data && data.items.length > 0 && <ProductRow products={data.items} />}
      </RecommendLayout>
  )
}