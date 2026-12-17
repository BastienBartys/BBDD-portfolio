import { convertToModelMessages, generateText, Output } from "ai";
import { z } from "zod";

const suggestionsSchema = z.object({
  suggestions: z.array(z.string().max(100)).length(3),
});

function buildSuggestionsPrompt(locale?: string, projectSlug?: string): string {
  const language = locale === "fr" ? "French" : "English";
  const summary = projectSummary(projectSlug);

  return [
    "You generate follow-up questions for a portfolio case study chat.",
    "Given the conversation so far, output exactly 3 short questions a curious visitor would naturally ask next.",
    `The final message ("${SUGGESTIONS_REQUEST}") comes from the site, not from the visitor.`,
    ...(summary ? [`The visitor is on this case study's page: ${summary}`] : []),
    "Rules:",
    "- Be specific to what was just discussed",
    ...(summary ? ["- Stay on this project unless the conversation moved elsewhere"] : []),
    "- Do not repeat questions already asked",
    "- Keep each question under 80 characters",
    `- Write every question in the language the visitor writes in. If that's unclear, use ${language}`,
  ].join("\n");
}

const limiter = createEndpointLimiter(CHAT_RATE_LIMITS.suggestions);

export default defineEventHandler(async (event) => {
  // Suggestions follow the clone's reply, so the conversation ends with it.
  const { messages, locale, projectSlug } = await readGuardedChatBody(event, limiter, {
    projectSlugs: PROJECT_SLUGS,
    lastRole: "assistant",
  });

  const openrouter = createOpenRouterClient();

  try {
    const { output } = await generateText({
      model: openrouter(chatModelId()),
      output: Output.object({ schema: suggestionsSchema }),
      system: buildSuggestionsPrompt(locale, projectSlug),
      messages: suggestionsMessages(await convertToModelMessages(messages)),
      // Three short questions; this caps the cost of any single request.
      maxOutputTokens: 500,
      abortSignal: requestAbortSignal(event),
    });
    return { suggestions: output.suggestions };
  } catch (error) {
    if (isKeyLimitError(error)) throw createError(KEY_LIMIT_ERROR);
    throw error;
  }
});
