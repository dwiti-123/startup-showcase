"use client";

import { useState } from "react";
import SearchBox from "@/app/components/SerachBox";
import Answer from "@/app/components/Answer";
import SourceCard, { Source } from "@/app/components/SourceCard";
import Legend from "@/app/components/Legend";
import { AskResponse } from "@/app/lib/type";

const EXAMPLE_QUESTIONS = [
  "pricing comparison between Fly.io, Railway, and Render for a Node app",
  "how to migrate a Django app from SQLite to CockroachDB in production",
  "how to set up Postgres row-level security in Supabase",
];

export default function Home() {
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AskResponse | null>(null);
  const [error, setError] = useState("");

  const runSearch = async (q: string) => {
    if (!q.trim()) return;

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch response.");
      }

      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => runSearch(question);

  const handleExampleClick = (q: string) => {
    setQuestion(q);
    runSearch(q);
  };

  const sources: Source[] = result?.output?.content?.sources ?? [];
  const answer = result?.output?.content?.answer ?? "";

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold">Sift</h1>
          <p className="mt-3 text-gray-600">
            Search the web — we tell you which results are actually worth reading.
          </p>
        </div>

        <SearchBox
          question={question}
          setQuestion={setQuestion}
          loading={loading}
          onSubmit={handleSearch}
        />

        {!result && !loading && (
          <div className="mx-auto mt-4 flex max-w-2xl flex-wrap justify-center gap-2">
            <span className="w-full text-center text-xs text-gray-400">
              Try one of these:
            </span>
            {EXAMPLE_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => handleExampleClick(q)}
                className="rounded-full border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-600 transition hover:border-gray-400 hover:bg-gray-100"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {error && (
          <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {loading && (
          <div className="mt-8 text-center text-gray-500">Searching...</div>
        )}

        {result && (
          <div className="mt-2">
            {answer && <Answer answer={answer} />}

            <div className="mt-8 mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">
                {sources.length} Sources Evaluated
              </h2>
              <span className="text-sm text-gray-500">
                Search Type: {result.resolvedSearchType}
              </span>
            </div>

            <Legend />

            <div className="grid gap-4 sm:grid-cols-2">
              {sources.map((source, i) => (
                <SourceCard key={i} source={source} />
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}