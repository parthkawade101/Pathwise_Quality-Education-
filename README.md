# Pathwise

Pathwise is an independent, open-source learning application created by an open-source engineering team. It combines structured subject pathways, student progress insights, and a conversational AI tutor built for patient, Socratic teaching.

## Features

- Personalized student dashboard with progress and learning metrics
- Structured pathways for Computer Science, Mathematics, and Environmental Science
- Subject and difficulty controls for focused tutoring
- Streaming Markdown responses powered by Google Gemini
- Private, browser-based conversation persistence

## Local development

1. Install dependencies with `bun install`.
2. Copy `.env.example` to `.env`.
3. Create a Gemini API key in Google AI Studio and set `GEMINI_API_KEY`.
4. Start the application with `bun run dev`.

The API key is read only by the server and is never included in the browser bundle.

## Technology

React 19, TanStack Start, Vite, Tailwind CSS, AI SDK, Google Gemini, and Lucide icons.

## License

This project is intended for open-source educational use.
