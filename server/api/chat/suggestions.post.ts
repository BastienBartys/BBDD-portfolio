import type { UIMessage } from "ai";
import { convertToModelMessages, generateObject } from "ai";
import { z } from "zod";

const suggestionsSchema = z.object({
  suggestions: z.array(z.string().max(100)).length(3),
});

function buildSuggestionsPrompt(locale?: string): string {
  const language = locale === "fr" ? "French" : "English";

  return [
    "You generate follow-up questions for a portfolio case study chat.",
    "Given the conversation so far, output exactly 3 short questions a curious visitor would naturally ask next.",
    "Rules:",
    "- Be specific to what was just discussed",
    "- Do not repeat questions already asked",
    "- Keep each question under 80 characters",
    `- Write every question in ${language}`,
  ].join("\n");
}

export default defineEventHandler(async (event) => {
  const {
    messages,
    locale,
  }: {
    messages: UIMessage[];
    locale?: string;
  } = await readBody(event);

  if (!messages?.length) {
    return { suggestions: [] as string[] };
  }

  const openrouter = createOpenRouterClient();

  const { object } = await generateObject({
    model: openrouter("google/gemini-2.5-flash"),
    schema: suggestionsSchema,
    system: buildSuggestionsPrompt(locale),
    messages: await convertToModelMessages(messages),
  });

  return { suggestions: object.suggestions };
});
