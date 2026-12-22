import Link from "next/link";

interface BrandListProps {
  letter: string;
  brands: readonly string[];
}

export function BrandList({ letter, brands }: BrandListProps) {
  return (
    <section className="min-w-0 flex-1">
      <h2 className="mb-4 flex items-baseline gap-3 text-2xl font-bold text-gray-900">
        {letter}
        <span className="text-sm font-normal text-gray-500">
          {brands.length} {brands.length === 1 ? "brand" : "brands"}
        </span>
      </h2>

      {brands.length === 0 ? (
        <div className="rounded-xl bg-gray-50 px-6 py-16 text-center">
          <p className="font-semibold text-gray-700">No brands start with “{letter}”</p>
          <p className="mt-1 text-sm text-gray-400">Pick another letter to keep exploring.</p>
        </div>
      ) : (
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
      )}
    </section>
  );
}