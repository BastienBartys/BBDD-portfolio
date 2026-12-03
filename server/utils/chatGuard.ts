// Request guard shared by the chat endpoints (issue #9). The rules themselves live in
// chatRequest.ts and rateLimit.ts, where they are unit tested.
import type { EndpointLimiter, RateLimitResult } from "./rateLimit";
import { clientIp, isCrossSiteRequest, parseChatBody, type ChatBody } from "./chatRequest";

type ChatEvent = Parameters<typeof readBody>[0];

/** Bigger bodies aren't a chat (the largest valid one is ~200 KB): refuse before reading them. */
const MAX_BODY_BYTES = 256 * 1024;

/**
 * Everything a chat endpoint must do before calling the model, in order:
 * 1. refuse cross-site browser calls (403),
 * 2. apply the visitor's rate limits (429), before reading anything,
 * 3. read and validate the body (413, 400),
 * 4. spend one unit of the site's daily budget (429 "come back tomorrow").
 * Only valid requests reach step 4, so junk requests can't use up the budget.
 */
export async function readGuardedChatBody(
  event: ChatEvent,
  limiter: EndpointLimiter,
  options: Parameters<typeof parseChatBody>[1],
): Promise<ChatBody> {
  if (isCrossSiteRequest(getRequestHeader(event, "sec-fetch-site"))) {
    throw createError({ statusCode: 403, statusMessage: "Cross-site requests are not allowed" });
  }

  const ip = clientIp(
    getRequestHeader(event, "x-forwarded-for"),
    event.node.req.socket.remoteAddress,
    Number(useRuntimeConfig(event).chatTrustedProxies),
  );
  refuseIfLimited(event, limiter.hitVisitor(ip));

  const length = Number(getRequestHeader(event, "content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    throw createError({ statusCode: 413, statusMessage: "Request too large" });
  }
  const raw = await readBody(event).catch(() => undefined);
  const result = parseChatBody(raw, options);
  if (!result.ok) {
    throw createError({ statusCode: 400, statusMessage: `Invalid chat request: ${result.reason}` });
  }

  refuseIfLimited(event, limiter.spendBudget());
  return result.body;
}

function refuseIfLimited(event: ChatEvent, result: RateLimitResult) {
  if (result.allowed) return;
  setResponseHeader(event, "Retry-After", result.retryAfterSeconds);
  // The chat UI reads `data.code` to tell the visitor which limit they hit.
  const code = result.scope === "daily_budget" ? "daily_budget" : "rate_limited";
  throw createError({ statusCode: 429, statusMessage: "Too many requests", data: { code } });
}

/** Aborts when the visitor disconnects, so the model stops generating (and billing). */
export function requestAbortSignal(event: ChatEvent): AbortSignal {
  const controller = new AbortController();
  const res = event.node.res;
  res.once("close", () => {
    if (!res.writableFinished) controller.abort();
  });
  return controller.signal;
}
