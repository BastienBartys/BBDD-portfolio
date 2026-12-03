// What went wrong with a chat request, for the message shown to the visitor.
// The AI SDK puts the server's response body in `error.message`; h3 errors are JSON
// with a `statusCode` and the `data` the server attached (see server/utils/chatGuard.ts).

/** Longest message a visitor can type. Must match CHAT_LIMITS.userChars on the server (a test checks). */
export const CHAT_MESSAGE_MAX_CHARS = 2000;

/**
 * - `rate_limited`: this visitor sent too many messages.
 * - `daily_budget`: the whole site has used its budget for today.
 */
export type ChatErrorKind = "rate_limited" | "daily_budget" | "generic";

export function chatErrorKind(error: unknown): ChatErrorKind {
  const message = error instanceof Error ? error.message : typeof error === "string" ? error : "";
  try {
    const body = JSON.parse(message) as { statusCode?: unknown; data?: { code?: unknown } };
    if (body?.statusCode === 429) {
      return body.data?.code === "daily_budget" ? "daily_budget" : "rate_limited";
    }
  } catch {
    // Not JSON: a network error or similar.
  }
  return "generic";
}
