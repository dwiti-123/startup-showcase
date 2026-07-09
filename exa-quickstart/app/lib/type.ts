export interface SearchResult {
  title: string;
  url: string;
  publishedDate?: string;
  author?: string;
  image?: string;
  highlights?: string[];
  text?: string;
}

export interface EvalSource {
  title: string;
  url: string;
  questionType: "comparison" | "diagnostic" | "how-to" | "factual";
  sourceType: "substantive" | "partial" | "seo-pattern";
  confidence: "high" | "medium" | "low";
  reasoning: string;
}

export interface AskResponse {
  requestId: string;
  resolvedSearchType: string;
  results: SearchResult[];
  output?: {
    content: {
      answer: string;
      sources: EvalSource[];
    };
    grounding?: {
      field: string;
      citations: { url: string; title: string }[];
      confidence: "high" | "medium" | "low";
    }[];
  };
}