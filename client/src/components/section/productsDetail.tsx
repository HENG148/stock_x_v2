import { WatchButton } from "@/src/features/watchlist/components/watchButton";
import { ProductDetailData } from "@/src/features/products/details.types";
import { ProductInfoAccordion, ProductSpecs } from "@/src/features/products/components/productsInfo";
import { ProductDescription } from "@/src/features/products/components/productsDescription";
import { ProductMarket } from "@/src/features/products/components/productMarket";
import { ShipBadge } from "../svg/shipBadge";
import { ShareButton } from "../svg/shareButton";

const TITLE_WORDS = 4;

function splitName(name: string): [string, string] {
  const words = name.trim().split(/\s+/);
  return [words.slice(0, TITLE_WORDS).join(" "), words.slice(TITLE_WORDS).join(" ")];
}

function ProductImage({ product }: { product: ProductDetailData }) {
  return (
    <div className="flex aspect-square items-center justify-center rounded-xl"> {/** bg-gray-50 */}
      {product.imageUrl ? (
        <img src={product.imageUrl} alt={product.name} className="h-full w-full object-contain p-8" />
      ) : (
        <span className="text-sm text-gray-400">No image</span>
      )}
    </div>
  );
}

export function ProductDetail({ product }: { product: ProductDetailData }) {
  // A saved subtitle wins. Without one, split the name by word count.
  const [title, subtitle] = product.subtitle
    ? [product.name, product.subtitle]
    : splitName(product.name);

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-300 px-6 py-6">
        <div className="mt-2 grid grid-cols-1 gap-12 lg:grid-cols-2">
          <ProductImage product={product} />

          <div>
            <div className="mb-4 flex items-center justify-between">
              {product.sku ? (
                <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                  {product.sku}
                </span>
              ) : (
                <span />
              )}
              <div className="flex items-center gap-3">
                <WatchButton productId={product.id} />
                <ShareButton />
              </div>
            </div>

            <div className="mb-4 space-y-1">
              <h1 className="text-2xl font-bold leading-tight text-gray-900">{title}</h1>
              {subtitle && <p className="text-base text-gray-500">{subtitle}</p>}
            </div>

            <ShipBadge />
            <ProductMarket market={product.market} />
            <ProductInfoAccordion />
          </div>
        </div>

        <section className="mt-12 border-t border-gray-200 pt-10">
          <h2 className="mb-6 text-lg font-bold text-gray-900">Product details</h2>
          <div className="flex flex-col gap-12 lg:flex-row lg:gap-36">
            <ProductSpecs product={product} />
            <div>
              <h3 className="mb-3 text-base font-semibold text-gray-900">Product description</h3>
              {product.description ? (
                <ProductDescription text={product.description} />
              ) : (
                <p className="text-sm italic text-gray-400">No description available.</p>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}