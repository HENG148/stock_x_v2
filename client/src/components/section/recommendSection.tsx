"use client";

import { ProductRow } from "@/src/features/products/components/productsRow";
import { useRecommendProducts } from "@/src/features/products/hooks/useRecommendProducts";
import RecommendLayout from "../layout/product/recommend";

export default function Recommend() {
  const { data, isLoading, isError } = useRecommendProducts();

  const hasMore = (data?.pagination.total ?? 0) > (data?.items.length ?? 0);

  return (
    <RecommendLayout
      title="Recommended"
      tooltip="Hand-picked product from our team"
      seeAllHref={hasMore ? "/browse?section=recommended" : undefined}
    >
      {isLoading && <p className="text-sm text-gray-500">Loading recommended...</p>}
      {isError && <p className="text-sm text-red-600">Could not load recommended products.</p>}
      {data && data.items.length === 0 && (
        <p className="text-sm text-gray-500">No recommended products yet.</p>
      )}
      {data && data.items.length > 0 && <ProductRow products={data.items} />}
    </RecommendLayout>
  );
}

// "use client"

// import { ProductRow } from '@/src/features/products/components/productsRow';
// import { useRecommendProducts } from '@/src/features/products/hooks/useRecommendProducts'
// import RecommendLayout from '../layout/product/recommend';

// export default function Recommend() {
//   const { data, isLoading, isError } = useRecommendProducts();
//   if (isLoading || isError || !data?.items?.length) return null;
//   const hasMore = (data.pagination?.total ?? 0) > data.items.length;

//   return (
//     <RecommendLayout
//       title='Recommend'
//       tooltip='Hand-picked product from our team'
//       seeAllHref={hasMore ? "/browse?section=recommended" : undefined}
//     >
//       <ProductRow products={data?.items} />
//     </RecommendLayout>
//   )
// }
