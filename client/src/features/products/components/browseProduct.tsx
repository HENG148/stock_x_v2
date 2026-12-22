import { useProducts } from "../hooks/useProducts"
import { PAGE_SIZE } from "../services/products.service";
import { Pagination } from "./pagination";
import { ProductCard } from "./productsCard";

interface BrowseProductsProps {
  page: number
  hrefFor: (page: number) => string;
}

export function BrowseProducts({ page, hrefFor }: BrowseProductsProps) {
  const { data, isPending, isError } = useProducts({ page, sort: "newest" });
  if (isPending) return <p className="text-sm text-gray-500">Loading products...</p>;
  if (isError) return <p className="text-sm text-red-600">Could not load products.</p>;
  if (data.items.length === 0) return <p className="text-sm text-gray-500">No products yet.</p>;

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {data.items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Pagination 
        page={page}
        total={data.pagination.total}
        pageSize={PAGE_SIZE}
        hrefFor={hrefFor}
      />
    </>
  )
}