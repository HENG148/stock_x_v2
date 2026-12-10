"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { errorMessage } from "@/src/lib/api";
import { FieldsProps, FormErrors, ProductFormValues } from "@/src/features/products/types";
import { useCreateProduct } from "@/src/features/products/hooks/useCreateProducts";
import { EMPTY_FORM, productFormSchema, toCreateInput, toFormErrors } from "@/src/features/products/products.schemas";
import { ProductDetailsFields } from "../productDetailsFields";
import { PromotionFields } from "../promotionsField";

export function ProductForm() {
  const router = useRouter();
  const create = useCreateProduct();
  const [values, setValues] = useState<ProductFormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  const change: FieldsProps["onChange"] = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = productFormSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(toFormErrors(parsed.error));
      return;
    }
    create.mutate(toCreateInput(parsed.data), { onSuccess: () => router.push("/products") });
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ProductDetailsFields values={values} errors={errors} onChange={change} />
        </div>
        <PromotionFields values={values} errors={errors} onChange={change} />
      </div>

      {create.isError && (
        <p role="alert" className="text-sm text-red-600">
          {errorMessage(create.error, { 401: "Please log in again.", 403: "Your account can't add products." })}
        </p>
      )}

      <div className="flex items-center gap-3 pb-8">
        <button
          type="submit"
          disabled={create.isPending}
          className="cursor-pointer rounded-lg bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-gray-700 disabled:opacity-50"
        >
          {create.isPending ? "Saving..." : "Add product"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="cursor-pointer rounded-lg border border-gray-200 bg-white px-6 py-2.5 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}