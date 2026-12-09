// What the chat does once the OpenRouter key's own spending limit is used up.
// OpenRouter then refuses every request until the limit resets (midnight UTC for a daily
// limit). Its docs give 402 or 403 for this, always with
// error.metadata.limit_source = "openrouter_key_limit".
// The site's own daily budget (rateLimit.ts) usually stops first, but on Vercel it's only
// approximate, so this is what visitors see when the OpenRouter limit is reached anyway.

const KEY_LIMIT_SOURCE = "openrouter_key_limit";

interface ErrorLike {
  statusCode?: unknown;
  responseBody?: unknown;
  message?: unknown;
  lastError?: unknown;
  cause?: unknown;
}

/** True when OpenRouter refused the request because the key's spending limit is used up. */
export function isKeyLimitError(error: unknown, depth = 0): boolean {
  if (!error || typeof error !== "object" || depth > 3) return false;
  const e = error as ErrorLike;
  if (e.statusCode === 402 || e.statusCode === 403) {
    const text = [e.responseBody, e.message].filter((part) => typeof part === "string").join(" ");
    if (text.includes(KEY_LIMIT_SOURCE) || /key limit/i.test(text)) return true;
  }
  // The AI SDK can wrap the provider's error (RetryError.lastError, or a cause).
  return isKeyLimitError(e.lastError, depth + 1) || isKeyLimitError(e.cause, depth + 1);
}

/**
 * The same error the site's own daily budget gives (chatGuard.ts), so the visitor sees
 * "come back tomorrow" (app/utils/chatError.ts reads `statusCode` and `data.code`).
 */
export const KEY_LIMIT_ERROR = {
  statusCode: 429,
  statusMessage: "Too many requests",
  data: { code: "daily_budget" },
} as const;

/** The error text sent in the chat stream when a reply fails. Other errors stay vague. */
export function chatStreamErrorText(error: unknown): string {
  if (isKeyLimitError(error)) {
    console.warn("[chat] The OpenRouter key's spending limit is reached: telling visitors to come back tomorrow.");
    return JSON.stringify(KEY_LIMIT_ERROR);
  }
  // Visitors only see a vague message, so the cause has to reach the server logs
  // (a retired model id took the chat down unnoticed, issue #49).
  console.error("[chat] The reply failed:", error);
  return "An error occurred.";
}
