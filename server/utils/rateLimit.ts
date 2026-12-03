// In-memory rate limiting for the chat endpoints (issue #9).
// The site runs as a single container, so memory is enough: limits reset on restart.
// Pure, no Nitro auto-imports, so tests can import this file directly.

export type RateLimitResult = { allowed: boolean; retryAfterSeconds: number };

export interface RateLimiter {
  hit(key: string, now?: number): RateLimitResult;
}

/** Allows `limit` hits per key in each fixed window of `windowMs`. */
export function createRateLimiter({
  limit,
  windowMs,
  maxKeys = 10_000,
}: {
  limit: number;
  windowMs: number;
  /** Memory bound: past this many keys, the oldest windows are dropped. */
  maxKeys?: number;
}): RateLimiter {
  const windows = new Map<string, { count: number; resetAt: number }>();

  function makeRoom(now: number) {
    for (const [key, entry] of windows) {
      if (entry.resetAt <= now) windows.delete(key);
    }
    // Still full (many visitors at once, or faked IPs): drop the oldest windows.
    // The daily caps still bound the total.
    for (const key of windows.keys()) {
      if (windows.size < maxKeys) break;
      windows.delete(key);
    }
  }

  return {
    hit(key, now = Date.now()) {
      let entry = windows.get(key);
      if (!entry || entry.resetAt <= now) {
        windows.delete(key);
        if (windows.size >= maxKeys) makeRoom(now);
        entry = { count: 0, resetAt: now + windowMs };
        windows.set(key, entry);
      }
      entry.count++;
      const allowed = entry.count <= limit;
      return { allowed, retryAfterSeconds: allowed ? 0 : Math.ceil((entry.resetAt - now) / 1000) };
    },
  };
}

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

/**
 * Limits per endpoint: per visitor (IP), and a daily cap for the whole site that
 * bounds the OpenRouter cost even if someone fakes many IPs.
 * A chat request costs at most ~$0.005 (≈3.5k prompt tokens + 1.5k reply tokens on
 * Gemini 2.5 Flash), so the daily caps keep the worst case around $5–10 a day.
 * The OpenRouter key's monthly spending limit is the final safety net.
 */
export const CHAT_RATE_LIMITS = {
  chat: { perVisitor: { limit: 20, windowMs: 10 * MINUTE }, daily: { limit: 1000, windowMs: DAY } },
  suggestions: { perVisitor: { limit: 30, windowMs: 10 * MINUTE }, daily: { limit: 1000, windowMs: DAY } },
} as const;

/** One visitor limiter and one site-wide limiter. A request must pass both. */
export function createEndpointLimiter(limits: (typeof CHAT_RATE_LIMITS)[keyof typeof CHAT_RATE_LIMITS]) {
  const perVisitor = createRateLimiter(limits.perVisitor);
  const daily = createRateLimiter({ ...limits.daily, maxKeys: 1 });
  return {
    hit(ip: string, now = Date.now()): RateLimitResult {
      const visitor = perVisitor.hit(ip, now);
      if (!visitor.allowed) return visitor;
      return daily.hit("site", now);
    },
  };
}
