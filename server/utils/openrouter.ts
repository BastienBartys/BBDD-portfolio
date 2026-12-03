import { createOpenRouter } from "@openrouter/ai-sdk-provider";

export function createOpenRouterClient() {
  const apiKey = useRuntimeConfig().openrouterApiKey;
  if (!apiKey) {
    console.error("[chat] NUXT_OPENROUTER_API_KEY is not set: the chat is unavailable.");
    throw createError({ statusCode: 503, statusMessage: "Chat unavailable" });
  }
  return createOpenRouter({ apiKey });
}
