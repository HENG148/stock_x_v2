"use client";

import { useState } from "react";

const COLLAPSED_LENGTH = 280;

export function ProductDescription({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > COLLAPSED_LENGTH;
  const shown = expanded || !isLong ? text : `${text.slice(0, COLLAPSED_LENGTH).trimEnd()}…`;

  return (
    <div>
      <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">{shown}</p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="mt-2 cursor-pointer border-none bg-transparent p-0 text-sm font-semibold text-gray-900 underline"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  );
}