"use client";

import { useBrand } from "../hooks/useBrand";
import { BrandDirectory } from "./brandDirectory";

export function BrandsView() {
  const brands = useBrand();

  if (brands.isPending) return <p className="text-sm text-gray-500">Loading brands...</p>;
  if (brands.isError) return <p className="text-sm text-red-600">Could not load brands.</p>;

  return <BrandDirectory data={brands.data} />;
}