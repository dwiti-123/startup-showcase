"use client";

import { useState } from "react";

interface AnswerProps {
  answer: string;
}

const PREVIEW_LENGTH = 240;

export default function Answer({ answer }: AnswerProps) {
  const [expanded, setExpanded] = useState(false);

  const isLong = answer.length > PREVIEW_LENGTH;
  const displayed =
    isLong && !expanded ? answer.slice(0, PREVIEW_LENGTH).trimEnd() + "…" : answer;

  return (
    <section className="mt-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">
        Answer
      </h2>

      <div className="prose prose-gray max-w-none">
        <p className="whitespace-pre-wrap leading-7 text-gray-700">{displayed}</p>
      </div>

      {isLong && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-3 text-sm font-medium text-blue-600 hover:underline"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      )}
    </section>
  );
}