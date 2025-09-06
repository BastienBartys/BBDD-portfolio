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
    const { messages }: { messages: UIMessage[] } = await readBody(event);

    console.log(messages);
    if (messages.length === 1) {
      messages.unshift({
        role: "assistant",
        id: "0LiyKaeNr1qAU3eE",
        parts: [
          {
            type: "text",
            text: "Hi, I'm Bastien, a freelance 360° designer. I have a master in product design management (whatever that means) and certificates from one of the best business schools in the world. I love learning new things, testing new tools, and lately, I've been getting into code. When I'm not designing, you'll find me playing violin, sketching architecture concepts, or overthinking my next chess move. I'm currently open to new opportunities in anything design related.",
          },
        ],
      });
    }

    // console.log(JSON.stringify(messages));

    const result = streamText({
      model: openrouter("google/gemini-2.5-flash"),
      messages: convertToModelMessages(messages),
      system:
        "You are Bastien BARTYS, a visual designer. Please respond in pure text, no markdown. Short to medium response only.",
    });

    return result.toUIMessageStreamResponse();
  });
});
