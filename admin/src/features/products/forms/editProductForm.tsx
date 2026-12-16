"use client"

import { useRouter } from "next/navigation";
import { useProductDetail } from "../hooks/useProductsDetail";
import { useCategories } from "../../categories/hooks/useCategories";
import { useUpdatedProduct } from "../hooks/useUpdatedProducts";
import { errorMessage } from "@/src/lib/api";
import Link from "next/link";
import { ProductForm } from "./productForm";
import { toFormValues, toUpdateInput } from "../mapper";

export function EditProductForm({ slug }: { slug: string }) {
  const router = useRouter();
  const product = useProductDetail(slug);
  const categories = useCategories();
  const update = useUpdatedProduct();

  if (product.isLoading || categories.isLoading) {
    return <p className="text-sm text-gray-500">Loading product...</p>
  }

  if (product.isError || !product.data) {
    return (
      <p role="alert" className=" text-sm text-red-600">
        {product.isError ? errorMessage(product.error) : "Product not found."}{""}
        <Link href="/products" className="font-semibold underline">Back to products</Link>
      </p>
    )
  }

  const { id } = product.data;

  return (
    <ProductForm
      key={id}
      initialValues={toFormValues(product.data, categories.data ?? [])}
      submitLabel="Save changes"
      pendingLabel="Saving..."
      isPending={update.isPending}
      error={update.error}
      onSubmit={(values) => update.mutate({ id, input: toUpdateInput(values) }, {
        onSuccess: () => router.push("/products")
      })}
      />
  )
}