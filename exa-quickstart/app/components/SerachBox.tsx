"use client";

import { KeyboardEvent } from "react";

interface SearchBoxProps {
  question: string;
  setQuestion: (value: string) => void;
  loading: boolean;
  onSubmit: () => void;
}

export default function SearchBox({
  question,
  setQuestion,
  loading,
  onSubmit,
}: SearchBoxProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      if (!loading && question.trim()) {
        onSubmit();
      }
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="flex items-end gap-2 rounded-xl border border-gray-300 bg-white p-2 transition focus-within:border-black">
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question..."
          rows={1}
          className="max-h-32 min-h-[2.5rem] flex-1 resize-none rounded-lg border-0 p-2 text-sm outline-none focus:ring-0"
        />

        <button
          onClick={onSubmit}
          disabled={loading || !question.trim()}
          className="shrink-0 rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      <p className="mt-1.5 pl-1 text-xs text-gray-400">
        Press <kbd className="rounded border px-1">Ctrl</kbd>/<kbd className="rounded border px-1">⌘</kbd> +{" "}
        <kbd className="rounded border px-1">Enter</kbd> to submit
      </p>
    </div>
  );
}