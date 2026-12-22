"use client";

import { SECTION_INFO, SECTION_VALUES, type ProductSection } from "../features/products/constants"
import { FieldsProps } from "../features/products/types";
import { FormCard } from "./field"

export function PromotionFields({ values, onChange }: FieldsProps) {
  function handleSection(section: ProductSection) {
    onChange("section", section);
    if (section !== "all") onChange("isFeatured", true);
  }

  return (
    <FormCard title="Where it appears">
      <fieldset className="mb-5">
        <legend className="mb-2 text-xs font-semibold text-gray-500">Section</legend>
        <div className="grid grid-cols-1 gap-2">
          {SECTION_VALUES.map((value) => (
            <label
              key={value}
              className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-gray-200 p-3 transition-colors has-checked:border-gray-900 has-checked:bg-gray-50"
            >
              <input
                type="radio"
                name="section"
                value={value}
                checked={values.section === value}
                onChange={() => handleSection(value)}
                className="mt-0.5 accent-gray-900"
              />
              <span>
                <span className="block text-sm font-medium text-gray-900">{SECTION_INFO[value].label}</span>
                <span className="block text-xs text-gray-400">{SECTION_INFO[value].description}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </FormCard>
  );
}