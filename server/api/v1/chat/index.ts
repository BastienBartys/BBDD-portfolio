import type { UIMessage } from "ai";
import { streamText, convertToModelMessages } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";

export default defineLazyEventHandler(async () => {
  const apiKey = useRuntimeConfig().openrouterApiKey;
  if (!apiKey) throw new Error("Missing OpenRouter API key");
  const openrouter = createOpenRouter({
    apiKey: apiKey,
  });

  return defineEventHandler(async (event: any) => {
    const { messages }: { messages: UIMessage[] } = await readBody(event);

    const result = streamText({
      model: openrouter("google/gemini-2.5-flash"),
      messages: convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
  });
});
