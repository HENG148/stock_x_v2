"use client";

import { useMemo } from "react";
import { letterSectionId, useActiveLetter } from "../hooks/useActiveLetter";
import { AlphabetNav } from "./alphabetNav";
import { BrandSection } from "@/src/components/section/brandSection";

interface BrandDirectoryProps {
  data: Record<string, readonly string[]>;
}

export function BrandDirectory({ data }: BrandDirectoryProps) {
  const letters = useMemo(() => Object.keys(data), [data]);
  const filled = useMemo(() => letters.filter((l) => (data[l]?.length ?? 0) > 0), [letters, data]);
  const [active, setActive] = useActiveLetter(filled);

  if (filled.length === 0) {
    return (
      <div className="rounded-xl bg-gray-50 px-6 py-16 text-center">
        <p className="font-semibold text-gray-700">No brands yet</p>
        <p className="mt-1 text-sm text-gray-400">Brands will appear here once they are added.</p>
      </div>
    );
  }

  const select = (letter: string) => {
    setActive(letter);
    document.getElementById(letterSectionId(letter))?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="flex flex-col gap-4 md:flex-row md:gap-10">
      <AlphabetNav letters={letters} active={active} available={new Set(filled)} onSelect={select} />
      <div className="min-w-0 flex-1 space-y-8">
        {filled.map((letter) => (
          <BrandSection key={letter} letter={letter} brands={data[letter] ?? []} />
        ))}
      </div>
    </div>
  );
}