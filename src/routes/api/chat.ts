import { createFileRoute } from "@tanstack/react-router";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { createTutorModel } from "@/lib/ai.server";

const TUTOR_PROMPT = `You are a world-class, patient academic AI Tutor. Assess the student's knowledge level, use helpful analogies, break concepts down into modular pieces, and adopt the Socratic method by asking engaging follow-up questions instead of giving away answers immediately.

Keep explanations accurate, encouraging, and age-appropriate. Structure longer explanations with concise Markdown headings and lists. When code is useful, provide a short fenced code block and explain it. Never claim a student has mastered something without checking their understanding.`;

type ChatBody = { messages?: unknown; subject?: unknown; difficulty?: unknown };

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = (await request.json()) as ChatBody;
        if (!Array.isArray(body.messages) || body.messages.length > 100)
          return new Response("A valid message history is required.", { status: 400 });
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey)
          return new Response(
            "Tutor setup is incomplete. Add GEMINI_API_KEY to your environment.",
            { status: 503 },
          );
        const subject =
          typeof body.subject === "string" ? body.subject.slice(0, 60) : "General Studies";
        const difficulty =
          typeof body.difficulty === "string" ? body.difficulty.slice(0, 30) : "Beginner";
        const messages = body.messages as UIMessage[];
        const result = streamText({
          model: createTutorModel(apiKey),
          system: `${TUTOR_PROMPT}\n\nCurrent subject: ${subject}. Current difficulty: ${difficulty}.`,
          messages: await convertToModelMessages(messages),
        });
        return result.toUIMessageStreamResponse({ originalMessages: messages });
      },
    },
  },
});
