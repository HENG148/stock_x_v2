import { Product } from "../types";
import { ProductCardSkeleton } from "./productsCardSkeleton";
import { ProductCard } from "./productsCard";

interface ProductRowProps {
  products?: Product[];
  skeletonCount?: number;
}

export function ProductRow({ products, skeletonCount = 6 }: ProductRowProps) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {products
        ? products.map((pro) => <ProductCard key={pro.id} product={pro} />)
        : Array.from({ length: skeletonCount }, (_, i) => <ProductCardSkeleton key={i} />)
      }
    </div>
  )
}