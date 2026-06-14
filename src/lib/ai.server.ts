import { createGoogleGenerativeAI } from "@ai-sdk/google";

export function createTutorModel(apiKey: string) {
  return createGoogleGenerativeAI({ apiKey })("gemini-2.5-flash");
}
