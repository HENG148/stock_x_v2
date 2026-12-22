"use client";

import { useEffect, useRef, useState } from "react";
import { formatPrice } from "@/src/utils/buildHref";

const CHART = [
  [4, 3.5, 36, 23], [4.5, 4, 36.5, 23.5], [5, 4.5, 37.5, 23.5],
  [5.5, 5, 38, 24], [6, 5.5, 38.5, 24], [6.5, 6, 39, 24.5],
  [7, 6, 40, 25], [7.5, 6.5, 40.5, 25.5], [8, 7, 41, 26],
  [8.5, 7.5, 42, 26.5], [9, 8, 42.5, 27], [9.5, 8.5, 43, 27.5],
  [10, 9, 44, 28], [10.5, 9.5, 44.5, 28.5], [11, 10, 45, 29],
  [11.5, 10.5, 45.5, 29.5], [12, 11, 46, 30], [12.5, 11.5, 47, 30.5],
  [13, 12, 47.5, 31], [13.5, 12.5, 48, 31.5], [14, 13, 48.5, 32],
] as const;

type Row = (typeof CHART)[number];

const UNITS = {
  "US M": (r: Row) => `US ${r[0]}`,
  "US W": (r: Row) => `US ${r[0] + 1.5}W`,
  UK: (r: Row) => `UK ${r[1]}`,
  CM: (r: Row) => `${r[3]} CM`,
  KR: (r: Row) => `KR ${r[3] * 10}`,
  EU: (r: Row) => `EU ${r[2]}`,
};

type Unit = keyof typeof UNITS;

type Props = {
  value: string | null; // US men's size, null means "All"
  onChange: (size: string | null) => void;
  lowestAsk: string | null;
  sizeAsks: Readonly<Record<string, string>>;
  availableSizes: readonly string[];
};

export function SizeSelect({ value, onChange, lowestAsk, sizeAsks, availableSizes }: Props) {
  const [open, setOpen] = useState(false);
  const [unit, setUnit] = useState<Unit>("US M");
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const select = (size: string | null) => {
    onChange(size);
    setOpen(false);
  };

  const selectedRow = CHART.find((r) => String(r[0]) === value);

  const tile = (selected: boolean) =>
    `rounded-md border py-2 text-center text-sm transition-colors hover:border-gray-900 ${
      selected ? "border-green-800 ring-1 ring-green-800" : "border-gray-300"
    }`;

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between rounded-lg border border-gray-300 px-4 py-3 text-sm"
      >
        <span className="text-gray-900">Size:</span>
        <span className="font-semibold text-gray-900">
          {selectedRow ? UNITS[unit](selectedRow) : "All"} {open ? "▴" : "▾"}
        </span>
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-20 mt-1 rounded-lg border border-gray-200 bg-white p-3 shadow-lg">
          <p className="mb-2 text-sm text-gray-900">Size and Conversions</p>

          <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
            {(Object.keys(UNITS) as Unit[]).map((u) => (
              <button
                key={u}
                type="button"
                aria-pressed={unit === u}
                onClick={() => setUnit(u)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ${
                  unit === u ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-700"
                }`}
              >
                {u}
              </button>
            ))}
          </div>

          {/* Scroll area */}
          <div className="max-h-80 overflow-y-auto overscroll-contain p-0.5">
            <button
              type="button"
              onClick={() => select(null)}
              className={`mb-2 w-full ${tile(value === null)}`}
            >
              <span className="block text-gray-900">All</span>
              <span className="block text-green-700">
                {lowestAsk ? formatPrice(lowestAsk) : "Bid"}
              </span>
            </button>

            <div className="grid grid-cols-3 gap-2">
              {CHART.map((row) => {
                const size = String(row[0]);
                const ask = sizeAsks[size];
                const available = availableSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => select(size)}
                    className={tile(value === size)}
                  >
                    <span className="block text-gray-900">{UNITS[unit](row)}</span>
                    <span className={`block ${ask || available ? "text-green-700" : "text-gray-400"}`}>
                      {ask ? formatPrice(ask) : available ? "Ask" : "Bid"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}