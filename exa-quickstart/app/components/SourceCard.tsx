"use client";

export interface Source {
  title: string;
  url: string;
  sourceType: "substantive" | "partial" | "seo-pattern";
  confidence: "high" | "medium" | "low";
  questionType: "comparison" | "diagnostic" | "how-to" | "factual";
  reasoning: string;
}

interface SourceCardProps {
  source: Source;
}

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

const confidenceStyles: Record<Source["confidence"], string> = {
  high: "bg-blue-100 text-blue-700",
  medium: "bg-slate-100 text-slate-700",
  low: "bg-gray-100 text-gray-500",
};

export default function SourceCard({ source }: SourceCardProps) {
  return (
    
     <a href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
    >
      <div className="mb-2 flex flex-wrap items-center gap-1.5">
        <span
          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badgeStyles[source.sourceType]}`}
        >
          {displayLabel[source.sourceType]}
        </span>
        <span
          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${confidenceStyles[source.confidence]}`}
        >
          {source.confidence} confidence
        </span>
      </div>

      <h3 className="line-clamp-2 font-semibold text-gray-900 group-hover:text-blue-600 group-hover:underline">
        {source.title}
      </h3>
      <p className="mt-0.5 truncate text-xs text-gray-400">{source.url}</p>

      <p className="mt-2 line-clamp-3 text-sm text-gray-600">{source.reasoning}</p>
    </a>
  );
}