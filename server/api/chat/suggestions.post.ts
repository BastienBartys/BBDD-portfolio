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

const limiter = createEndpointLimiter(CHAT_RATE_LIMITS.suggestions);

export default defineEventHandler(async (event) => {
  // Suggestions follow the clone's reply, so the conversation ends with it.
  const { messages, locale } = await readGuardedChatBody(event, limiter, {
    projectSlugs: PROJECT_SLUGS,
    lastRole: "assistant",
  });

  const openrouter = createOpenRouterClient();

  try {
    const { object } = await generateObject({
      model: openrouter("google/gemini-2.5-flash"),
      schema: suggestionsSchema,
      system: buildSuggestionsPrompt(locale),
      messages: await convertToModelMessages(messages),
      // Three short questions; this caps the cost of any single request.
      maxOutputTokens: 500,
      abortSignal: requestAbortSignal(event),
    });
    return { suggestions: object.suggestions };
  } catch (error) {
    if (isKeyLimitError(error)) throw createError(KEY_LIMIT_ERROR);
    throw error;
  }
});
