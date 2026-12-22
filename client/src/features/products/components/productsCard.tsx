// import Link from "next/link";
// import { Product } from "../types";
// import { formatPrice } from "@/src/utils/buildHref";
// import { WatchButton } from "../../watchlist/components/watchButton";

// interface ProductCardProps {
//   product: Product;
// }

// export function ProductCard({ product }: ProductCardProps) {
//   const { id, name, slug, brand, imageUrl, retailPrice } = product;

//   return (
//     <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-md">
//       <Link href={`/products/${slug}`} className="block no-underline">
//         <div className="flex aspect-4/3.5 items-center justify-center bg-gray-5"> {/* aspect-square */}
//           {imageUrl ? (
//             <img
//               src={imageUrl}
//               alt={name}
//               loading="lazy"
//               className="h-full w-full object-contain p-4 transition-transform group-hover:scale-105"
//             />
//           ) : (
//             <span className="text-xs text-gray-400">No image</span>
//           )}
//         </div>
//         <div className="p-3">
//           {brand && (
//             <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">{brand}</p>
//           )}
//           <h3 className="mt-0.5 line-clamp-2 text-sm font-semibold text-gray-900">{name}</h3>
//           {/* <p className="mt-3 text-[11px] text-gray-500">Lowest ask</p> */}
//           <p className="mt-3 text-[11px] text-gray-500">Retail Price</p>
//           <p className="text-[18px] font-bold text-gray-900">
//             {retailPrice ? formatPrice(retailPrice) : "No asks yet"}
//           </p>
//         </div>
//       </Link>
//       <div className="absolute right-2 top-2">
//         <WatchButton productId={id} />
//       </div>
//     </div>
//   );
// }

import Link from "next/link";
import { Product } from "../types";
import { formatPrice } from "@/src/utils/buildHref";
import { WatchButton } from "../../watchlist/components/watchButton";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { id, name, slug, brand, imageUrl, retailPrice } = product;

  return (
    <div className="group relative overflow-hidden rounded-xl bg-white transition-shadow hover:shadow-md">
      <Link href={`/products/${slug}`} className="block no-underline">
        <div className="flex aspect-4/3.5 items-center justify-center bg-gray-0">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={name}
              loading="lazy"
              className="h-full w-full object-contain p-4 transition-transform group-hover:scale-105"
            />
          ) : (
            <span className="text-xs text-gray-400">No image</span>
          )}
        </div>
        <div className="p-3">
          {brand && (
            <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">{brand}</p>
          )}
          <h3 className="mt-0.5 line-clamp-2 text-sm font-semibold text-gray-900">{name}</h3>
          <p className="mt-3 text-[11px] text-gray-500">Retail Price</p>
          <p className="text-[18px] font-bold text-gray-900">
            {retailPrice ? formatPrice(retailPrice) : "No price"}
          </p>
        </div>
      </Link>
      <div className="absolute right-2 top-2">
        <WatchButton productId={id} />
      </div>
    </div>
  );
}