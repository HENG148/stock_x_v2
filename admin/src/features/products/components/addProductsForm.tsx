"use client"

import { useRouter } from "next/navigation";
import { useCreateProduct } from "../hooks/useCreateProducts";
import { ProductForm } from "../forms/productForm";
import { toCreateInput } from "../mapper";
import { useState } from "react";

export function AddProductForm() {
  const router = useRouter();
  const create = useCreateProduct();
  const [formKey, setFormKey] = useState(0)

  return (
    <ProductForm
      key={formKey}
      submitLabel="Add Product"
      pendingLabel="Saving..."
      isPending={create.isPending}
      error={create.error}
      onSubmit={(values) => create.mutate(toCreateInput(values), {
        onSuccess: () => {
          setFormKey((k) => k + 1),
            router.push("/products")
        }
      })}
      />
  )
};