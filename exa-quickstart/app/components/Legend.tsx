"use client";

import { Source } from "@/app/components/SourceCard";

const badgeStyles: Record<Source["sourceType"], string> = {
  substantive: "bg-green-100 text-green-700 border-green-200",
  partial: "bg-yellow-100 text-yellow-700 border-yellow-200",
  "seo-pattern": "bg-red-100 text-red-700 border-red-200",
};

const displayLabel: Record<Source["sourceType"], string> = {
  substantive: "Solid source",
  partial: "Partly useful",
  "seo-pattern": "Low quality",
};

const explanation: Record<Source["sourceType"], string> = {
  substantive: "Has real, specific info you can actually use",
  partial: "Has some useful info, but missing key details",
  "seo-pattern": "Vague, generic, or written mainly for search rankings",
};

export default function Legend() {
  const types = Object.keys(badgeStyles) as Source["sourceType"][];

  return (
    <div className="mb-4 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-600">
      <p className="mb-2 font-medium text-gray-700">What these labels mean:</p>
      <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-1.5">
        {types.map((key) => (
          <span key={key} className="flex items-center gap-2">
            <span
              className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-semibold ${badgeStyles[key]}`}
            >
              {displayLabel[key]}
            </span>
            <span className="text-xs text-gray-500">{explanation[key]}</span>
          </span>
        ))}
      </div>
      <p className="mt-2 text-xs text-gray-400">
        The number next to it (high / medium / low) just means how sure we are about that label.
      </p>
    </div>
  );
}