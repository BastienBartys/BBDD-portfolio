import { streamText, convertToModelMessages } from "ai";

const limiter = createEndpointLimiter(CHAT_RATE_LIMITS.chat);

export default defineEventHandler(async (event) => {
  const { messages, projectSlug } = await readGuardedChatBody(event, limiter, {
    projectSlugs: PROJECT_SLUGS,
    lastRole: "user",
  });

  const openrouter = createOpenRouterClient();
  const system = await buildSystemPrompt(projectSlug);

  const result = streamText({
    model: openrouter("google/gemini-2.5-flash"),
    messages: await convertToModelMessages(messages),
    system,
    // Replies are meant to be short; this caps the cost of any single request.
    maxOutputTokens: 1500,
    abortSignal: requestAbortSignal(event),
  });

  // If OpenRouter's spending limit is reached, the visitor sees "come back tomorrow".
  return result.toUIMessageStreamResponse({ onError: chatStreamErrorText });
});
