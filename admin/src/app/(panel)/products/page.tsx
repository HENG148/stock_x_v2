import { ProductsTable } from "@/src/features/products/components/productsTable";
import Link from "next/link";

export const instant = false;

export default function AdminProductPage() {
  return (
    <>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">Products</h1>
          <Link
            href="/products/new"
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white no-underline transition-colors hover:bg-gray-700"
          >
            Add New Products
          </Link>
        </div>
        <ProductsTable />
      </div>
    </>
  )
}