import { streamText, convertToModelMessages } from "ai";

const limiter = createEndpointLimiter(CHAT_RATE_LIMITS.chat);

export default defineEventHandler(async (event) => {
  guardChatRequest(event, limiter);
  const { messages, projectSlug } = await readChatBody(event, {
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

  return result.toUIMessageStreamResponse();
});
