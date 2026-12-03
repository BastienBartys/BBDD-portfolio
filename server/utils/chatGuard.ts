// Request guards shared by the chat endpoints (issue #9). The rules themselves live in
// chatRequest.ts and rateLimit.ts, where they are unit tested.
import type { RateLimitResult } from "./rateLimit";
import { clientIp, isCrossSiteRequest, parseChatBody, type ChatBody } from "./chatRequest";

type ChatEvent = Parameters<typeof readBody>[0];

/** Bigger bodies aren't a chat (the largest valid one is ~200 KB): refuse before reading them. */
const MAX_BODY_BYTES = 256 * 1024;

/** Blocks cross-site browser calls and visitors over their rate limit. Run before reading the body. */
export function guardChatRequest(event: ChatEvent, limiter: { hit(ip: string): RateLimitResult }) {
  if (isCrossSiteRequest(getRequestHeader(event, "sec-fetch-site"))) {
    throw createError({ statusCode: 403, statusMessage: "Cross-site requests are not allowed" });
  }

  const ip = clientIp(
    getRequestHeader(event, "x-forwarded-for"),
    event.node.req.socket.remoteAddress,
    Number(useRuntimeConfig(event).chatTrustedProxies),
  );
  const { allowed, retryAfterSeconds } = limiter.hit(ip);
  if (!allowed) {
    setResponseHeader(event, "Retry-After", retryAfterSeconds);
    throw createError({ statusCode: 429, statusMessage: "Too many requests", data: { code: "rate_limited" } });
  }
}

/** Reads and validates the body, or answers 400/413. */
export async function readChatBody(
  event: ChatEvent,
  options: Parameters<typeof parseChatBody>[1],
): Promise<ChatBody> {
  const length = Number(getRequestHeader(event, "content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    throw createError({ statusCode: 413, statusMessage: "Request too large" });
  }

  const raw = await readBody(event).catch(() => undefined);
  const result = parseChatBody(raw, options);
  if (!result.ok) {
    throw createError({ statusCode: 400, statusMessage: `Invalid chat request: ${result.reason}` });
  }
  return result.body;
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
