import { Skeleton } from "@/src/components/ui/skeleton";
import { ProductGrid } from "@/src/features/products/components/productsGrid";

export function BrowseSkeleton() {
  return (
    <main className="mx-auto max-w-360 px-6 py-8">
      <Skeleton className="mb-6 h-8 w-48" />
      <ProductGrid />
    </main>
  )
}