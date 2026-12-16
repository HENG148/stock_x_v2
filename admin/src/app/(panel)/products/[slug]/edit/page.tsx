import { EditProductForm } from "@/src/features/products/forms/editProductForm";

export const instant = false;

export default async function EditProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold text-gray-900">Edit product</h1>
      <EditProductForm slug={slug} />
    </div>
  );
}