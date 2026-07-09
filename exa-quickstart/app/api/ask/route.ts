import { NextRequest, NextResponse } from "next/server";
import { exa } from "@/app/lib/exa";
import { SYSTEM_PROMPT } from "@/app/lib/exaPrompt";

export async function POST(req: NextRequest) {
  try {
    const { question } = await req.json();

    if (!question?.trim()) {
      return NextResponse.json(
        { error: "Question is required" },
        { status: 400 }
      );
    }

    const result = await exa.search(question, {
      type: "deep",
      numResults: 5,
      stream: false,

      systemPrompt: SYSTEM_PROMPT,

      outputSchema: {
        type: "object",
        properties: {
          answer: {
            type: "string",
            description: "Final synthesized answer to the user's question."
          },
          sources: {
            type: "array",
            description: "Evaluation of each source used.",
            items: {
              type: "object",
              properties: {
                title: {
                  type: "string"
                },
                url: {
                  type: "string"
                },
                questionType: {
                  type: "string",
                  enum: [
                    "comparison",
                    "diagnostic",
                    "how-to",
                    "factual"
                  ]
                },
                sourceType: {
                  type: "string",
                  enum: [
                    "substantive",
                    "partial",
                    "seo-pattern"
                  ]
                },
                confidence: {
                  type: "string",
                  enum: [
                    "high",
                    "medium",
                    "low"
                  ]
                },
                reasoning: {
                  type: "string"
                }
              },
              required: [
                "title",
                "url",
                "questionType",
                "sourceType",
                "confidence",
                "reasoning"
              ]
            }
          }
        },
        required: [
          "answer",
          "sources"
        ]
      },

      contents: {
        text: true,
        highlights: true
      }
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Failed to process request."
      },
      {
        status: 500
      }
    );
  }
}