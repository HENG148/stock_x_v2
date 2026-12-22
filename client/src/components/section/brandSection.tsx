import { letterSectionId } from "@/src/features/brand/hooks/useActiveLetter";
import Link from "next/link";

interface BrandSectionProps {
  letter: string;
  brands: readonly string[];
}

export function BrandSection({ letter, brands }: BrandSectionProps) {
  return (
    <section
      id={letterSectionId(letter)}
      data-letter={letter}
      className="scroll-mt-36 border-b border-gray-100 pb-8 last:border-0"
    >
      <h2 className="mb-4 flex items-baseline gap-3 text-2xl font-bold text-gray-900">
        {letter}
        <span className="text-sm font-normal text-gray-500">
          {brands.length} {brands.length === 1 ? "brand" : "brands"}
        </span>
      </h2>
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((brand) => (
          <li key={brand}>
            <Link
              href={`/browse?brand=${encodeURIComponent(brand)}`}
              className="block rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-900 no-underline transition-colors hover:border-gray-900"
            >
              {brand}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}