import { AddProductForm } from "@/src/features/products/components/addProductsForm";

export const instant = false;

export default function NewProductPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-gray-900">Add product</h1>
      <AddProductForm />
    </div>
  );
}