"use client";

import { DEFAULT_DESCRIPTION, DESCRIPTIONS } from "@/src/constants/browse";
import { useState } from "react";

export function BrowseHero({ title, slug }: { title: string; slug?: string }) {
  const [expanded, setExpanded] = useState(false);
  const topSlug = slug?.split("-")[0];
  const paragraphs = (topSlug && DESCRIPTIONS[topSlug]) || DEFAULT_DESCRIPTION;
  const visible = expanded ? paragraphs : paragraphs.slice(0, 1);

  return (
    <section className="mb-5 rounded-2xl bg-stone-100 px-6 py-7">
      <h1 className="text-3xl font-semibold text-gray-900">{title}</h1>
      <div className="mt-3 max-w-7xl space-y-3 text-sm text-gray-800">
        {visible.map((paragraph, index) => (
          <p key={index} className={expanded ? undefined : "line-clamp-2"}>
            {paragraph}
          </p>
        ))}
      </div>
      {paragraphs.length > 1 && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          className="mt-4 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-[#08a05c] hover:bg-gray-50"
        >
          {expanded ? "Read Less" : "Read More"}
        </button>
      )}
    </section>
  );
}