"use client";

import { useState } from "react";
import { useCategories } from "../features/categories/hooks/useCategories";
import { BRANDS } from "../features/products/constants";
import { FieldsProps } from "../features/products/types";
import { Field, FormCard, INPUT_CLASS } from "./field";



export function ProductDetailsFields({ values, errors, onChange }: FieldsProps) {
  const { data: categories = [], isLoading, isError } = useCategories();
  const parents = categories.filter((category) => category.parentId === null);
  const children = categories.filter((category) => category.parentId === values.categoryId);

  const OTHER = "__other__";
const [customBrand, setCustomBrand] = useState(
  values.brand !== "" && !BRANDS.some((b) => b === values.brand),
);

  function handleCategory(id: string) {
    onChange("categoryId", id);
    onChange("subcategoryId", "");
  }

  return (
    <FormCard title="Product details">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field label="Name *" htmlFor="name" error={errors.name} className="md:col-span-2">
          <input
            id="name"
            value={values.name}
            onChange={(e) => onChange("name", e.target.value)}
            placeholder="Jordan 1 Retro High OG..."
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Brand" htmlFor="brand" error={errors.brand} hint="Pick a suggestion or type a new brand.">
          <select
            id="brand"
            value={customBrand ? OTHER : values.brand}
            onChange={(e) => {
              if (e.target.value === OTHER) {
                setCustomBrand(true);
                onChange("brand", "");
              } else {
                setCustomBrand(false);
                onChange("brand", e.target.value);
              }
            }}
            className={INPUT_CLASS}
          >
            <option value="">No brand</option>
            {BRANDS.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
            <option value={OTHER}>Other...</option>
          </select>
          {customBrand && (
            <input
              aria-label="New brand"
              value={values.brand}
              onChange={(e) => onChange("brand", e.target.value)}
              placeholder="Type the brand name"
              className={`${INPUT_CLASS} mt-2`}
            />
          )}
        </Field>

        <Field label="SKU" htmlFor="sku" error={errors.sku}>
          <input
            id="sku"
            value={values.sku}
            onChange={(e) => onChange("sku", e.target.value)}
            placeholder="DD1391-100"
            className={INPUT_CLASS}
          />
        </Field>

        <Field
          label="Category"
          htmlFor="category"
          error={isError ? "Couldn't load categories." : undefined}
        >
          <select
            id="category"
            value={values.categoryId}
            disabled={isLoading}
            onChange={(e) => handleCategory(e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="">{isLoading ? "Loading..." : "No category"}</option>
            {parents.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Subcategory" htmlFor="subcategory">
          <select
            id="subcategory"
            value={values.subcategoryId}
            disabled={children.length === 0}
            onChange={(e) => onChange("subcategoryId", e.target.value)}
            className={INPUT_CLASS}
          >
            <option value="">{children.length === 0 ? "None available" : "No subcategory"}</option>
            {children.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Retail price (USD) *" htmlFor="retailPrice" error={errors.retailPrice}>
          <input
            id="retailPrice"
            inputMode="decimal"
            value={values.retailPrice}
            onChange={(e) => onChange("retailPrice", e.target.value)}
            placeholder="180.00"
            className={INPUT_CLASS}
          />
        </Field>

        <Field
          label="Image URL"
          htmlFor="imageUrl"
          error={errors.imageUrl}
          hint="Right-click a product image and choose Copy image address."
        >
          <input
            id="imageUrl"
            type="url"
            value={values.imageUrl}
            onChange={(e) => onChange("imageUrl", e.target.value)}
            placeholder="https://..."
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Description" htmlFor="description" error={errors.description} className="md:col-span-2">
          <textarea
            id="description"
            rows={3}
            value={values.description}
            onChange={(e) => onChange("description", e.target.value)}
            className={`${INPUT_CLASS} resize-none`}
          />
        </Field>
      </div>
    </FormCard>
  );
}