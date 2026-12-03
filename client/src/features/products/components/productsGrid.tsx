import Link from "next/link";
import { Product } from "../types";
import { ProductCardSkeleton } from "./productsCardSkeleton";
import { ProductCard } from "./productsCard";
// import { Skeleton } from "@/components/ui/Skeleton";
// import { ProductCard } from "@/features/products/components/ProductCard";

interface ProductGridProps {
  products?: Product[];
}

const grid = "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";

export function ProductGrid({ products }: ProductGridProps) {
  if (!products) {
    return (
      <div className={grid}>
        {Array.from({ length: 10 }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="py-24 text-center">
        <p className="text-lg font-semibold text-gray-700">No products found</p>
        <p className="mb-5 mt-1 text-sm text-gray-400">Try adjusting your filters or search</p>
        <Link
          href="/browse"
          className="rounded-lg bg-gray-900 px-5 py-2 text-sm font-semibold text-white no-underline hover:bg-gray-700"
        >
          View all products
        </Link>
      </div>
    );
  }

  return (
    <div className={grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}