"use client"

import { ProductRow } from '@/src/features/products/components/productsRow';
import { useRecommendProducts } from '@/src/features/products/hooks/useRecommendProducts'
import RecommendLayout from '../layout/product/recommend';

export default function Recommend() {
  const { data, isLoading, isError } = useRecommendProducts();
  if (isLoading || isError || !data?.items?.length) return null;
  const hasMore = (data.pagination?.total ?? 0) > data.items.length;

  return (
    <RecommendLayout
      title='Recommend'
      tooltip='Hand-picked product from our team'
      seeAllHref={hasMore ? "/browse?section=recommended" : undefined}
    >
      <ProductRow products={data?.items} />
    </RecommendLayout>
  )
}
