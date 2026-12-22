import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ApiError } from "@/src/lib/api";
import { productService } from "@/src/features/products/services/products.service";
import { ProductDetail } from "@/src/components/section/productsDetail";
import { ProductSkeleton } from "@/src/components/productSkeleton";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

async function ProductContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await productService.getBySlug(slug).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });

  return <ProductDetail product={product} />;
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}