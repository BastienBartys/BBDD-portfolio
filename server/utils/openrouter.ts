import { createOpenRouter } from "@openrouter/ai-sdk-provider";

/**
 * The default model behind the chat and its suggestions. OpenRouter retires old ids (2.5 Flash went
 * in late 2026, issue #49): pick a pinned replacement from https://openrouter.ai/api/v1/models.
 * Its price per token sizes the limits in rateLimit.ts ($0.10/day): change them together.
 * Needs structured outputs (suggestions.post.ts uses generateText with Output.object).
 */
export const CHAT_MODEL = "google/gemini-3.5-flash-lite";

/**
 * The model id to call: NUXT_CHAT_MODEL if it's set (to switch models without a code change,
 * issue #21), otherwise CHAT_MODEL. The same pricing caveat applies to the override.
 */
export function chatModelId(): string {
  return useRuntimeConfig().chatModel || CHAT_MODEL;
}

export function createOpenRouterClient() {
  const apiKey = useRuntimeConfig().openrouterApiKey;
  if (!apiKey) {
    console.error("[chat] NUXT_OPENROUTER_API_KEY is not set: the chat is unavailable.");
    throw createError({ statusCode: 503, statusMessage: "Chat unavailable" });
  }
  return createOpenRouter({ apiKey });
}
