"use client";

import { useState } from "react";
import { formatPrice } from "@/src/utils/buildHref";
import type { MarketData } from "@/src/features/products/details.types";
import { SizeSelect } from "./sizeSelect";

function price(value: string | null) {
  return value ? formatPrice(value) : "—";
}

type Props = {
  market: MarketData;
  availableSizes?: readonly string[];
  sizeAsks?: Readonly<Record<string, string>>; // e.g. { "9": "110" }
};

export function ProductMarket({ market, availableSizes = [], sizeAsks = {} }: Props) {
  const [size, setSize] = useState<string | null>(null);
  const buyNowPrice = size ? (sizeAsks[size] ?? null) : market.lowestAsk;

  return (
    <div className="mb-6">
      <SizeSelect
        value={size}
        onChange={setSize}
        lowestAsk={market.lowestAsk}
        sizeAsks={sizeAsks}
        availableSizes={availableSizes}
      />

      <div className="mt-5 rounded-xl border border-gray-200 p-5">
        <p className="text-xs text-gray-500">Buy Now for</p>
        <p className="mb-4 text-3xl font-extrabold text-gray-900">{price(buyNowPrice)}</p>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            disabled
            className="rounded-full border-2 border-gray-900 py-3 text-sm font-bold text-gray-900 disabled:opacity-60"
          >
            Make Offer
          </button>
          <button
            type="button"
            disabled
            className="rounded-full bg-green-600 py-3 text-sm font-bold text-white disabled:opacity-60"
          >
            Buy Now
          </button>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          Last Sale: <span className="font-bold text-gray-900">{price(market.lastSalePrice)}</span>
        </p>
      </div>

      <p className="mt-4 text-center text-sm font-semibold text-green-700">
        {market.highestBid
          ? `Sell Now for ${price(market.highestBid)} or Ask for More →`
          : "Sell with your own ask →"}
      </p>
    </div>
  );
}