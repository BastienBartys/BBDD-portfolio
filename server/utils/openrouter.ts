import { createOpenRouter } from "@openrouter/ai-sdk-provider";

export function createOpenRouterClient() {
  const apiKey = useRuntimeConfig().openrouterApiKey;
  if (!apiKey) throw new Error("Missing OpenRouter API key");
  return createOpenRouter({ apiKey });
}
