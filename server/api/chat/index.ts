import type { UIMessage } from "ai";
import { streamText, convertToModelMessages } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";

export default defineLazyEventHandler(async () => {
  const apiKey = useRuntimeConfig().openrouterApiKey;
  if (!apiKey) throw new Error("Missing OpenRouter API key");
  const openrouter = createOpenRouter({
    apiKey: apiKey,
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return defineEventHandler(async (event: any) => {
    const { messages, projectSlug }: { messages: UIMessage[]; projectSlug?: string } = await readBody(event);
    const system = await buildSystemPrompt(projectSlug);

    const result = streamText({
      model: openrouter("google/gemini-2.5-flash"),
      messages: await convertToModelMessages(messages),
      system,
    });

    return result.toUIMessageStreamResponse();
  });
});
