"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useCategories } from "@/src/features/categories/hooks/useCategories";
import type { Category } from "@/src/features/categories/services/category.service";
import { BRANDS } from "@/src/features/products/schemas";
import { clearHistory, getHistory, removeHistory, saveHistory } from "./searchHistory";

function resolveRoute(query: string, categories: Category[]): string {
  const lower = query.toLowerCase();

  const brand = BRANDS.find((b) => b.toLowerCase() === lower);
  if (brand) return `/browse?brand=${encodeURIComponent(brand)}`;

  const category = categories.find((c) => c.name.toLowerCase() === lower || c.slug === lower);
  if (category) return `/browse/${category.slug}`;

  return `/browse?q=${encodeURIComponent(query)}`;
}

export function NavSearch() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const categories = useCategories().data ?? [];
  const [focused, setFocused] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const submit = (value: string) => {
    const query = value.trim();
    if (!query) return;
    setHistory(saveHistory(query));
    setFocused(false);
    setInputValue("");
    router.push(resolveRoute(query, categories));
  };

  const visibleHistory = inputValue
    ? history.filter((h) => h.toLowerCase().includes(inputValue.toLowerCase()))
    : history;

  return (
    <div ref={containerRef} className="relative max-w-150 flex-1">
      <div className="flex h-10 items-center gap-2.5 rounded-lg border-[1.5px] border-transparent bg-gray-100 px-3.5 transition-all focus-within:border-gray-900 focus-within:bg-white focus-within:ring-2 focus-within:ring-gray-900/6">
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#aaa"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
          aria-hidden
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => {
            setHistory(getHistory());
            setFocused(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") submit(inputValue);
            if (e.key === "Escape") setFocused(false);
          }}
          placeholder="Search for brand, color, etc."
          aria-label="Search products"
          className="flex-1 border-none bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
        />
        <kbd className="shrink-0 rounded bg-gray-200 px-1.5 py-0.5 text-[11px] text-gray-400">Ctrl + K</kbd>
      </div>

      {focused && visibleHistory.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-black/5">
          <div className="flex items-center justify-between border-b border-gray-100 px-3.5 py-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Recent searches</span>
            <button
              type="button"
              onClick={() => setHistory(clearHistory())}
              className="text-xs text-gray-400 hover:text-gray-600"
            >
              Clear all
            </button>
          </div>
          {visibleHistory.map((item) => (
            <div key={item} className="group flex items-center justify-between hover:bg-gray-50">
              <button
                type="button"
                onClick={() => submit(item)}
                className="flex-1 px-3.5 py-2.5 text-left text-sm text-gray-700"
              >
                {item}
              </button>
              <button
                type="button"
                aria-label={`Remove ${item} from history`}
                onClick={() => setHistory(removeHistory(item))}
                className="px-3.5 py-2.5 text-base leading-none text-gray-300 opacity-0 transition-opacity hover:text-gray-500 group-hover:opacity-100"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}