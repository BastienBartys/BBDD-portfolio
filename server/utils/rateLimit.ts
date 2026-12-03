// In-memory rate limiting for the chat endpoints (issue #9).
// The site runs as a single container, so memory is enough: limits reset on restart.
// Pure, no Nitro auto-imports, so tests can import this file directly.

/** `daily_budget`: the whole site has used its budget for the day. */
export type RateLimitScope = "visitor" | "daily_budget";

export type RateLimitResult =
  | { allowed: true; retryAfterSeconds: 0 }
  | { allowed: false; retryAfterSeconds: number; scope: RateLimitScope };

export interface RateLimiter {
  hit(key: string, now?: number): { allowed: boolean; retryAfterSeconds: number };
}

/**
 * Allows `limit` hits per key in each window of `windowMs`. Windows are aligned on
 * the clock (multiples of `windowMs` since 1970), so a day window resets at midnight UTC,
 * like OpenRouter's daily spending limit.
 */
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
    // The site-wide daily budget still bounds the total.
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
        entry = { count: 0, resetAt: Math.floor(now / windowMs) * windowMs + windowMs };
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
 * Sized for an OpenRouter spending limit of about $0.10 a day (reset daily).
 * Estimated cost (Gemini 2.5 Flash list prices): ~$0.002 per chat message
 * (~3.5k prompt tokens + a ~300-token reply) and ~$0.0003 per suggestions call,
 * so the daily budgets below come to ~$0.07–0.08: the site says "come back tomorrow"
 * just before OpenRouter would start refusing. Check the real cost per message on
 * OpenRouter's Activity page and adjust these if the budget changes.
 * Per visitor: room for a real conversation, but one person can't use the whole day.
 */
export const CHAT_RATE_LIMITS = {
  chat: {
    perVisitor: [
      { limit: 10, windowMs: 10 * MINUTE },
      { limit: 15, windowMs: DAY },
    ],
    dailyBudget: { limit: 30, windowMs: DAY },
  },
  suggestions: {
    perVisitor: [
      { limit: 15, windowMs: 10 * MINUTE },
      { limit: 20, windowMs: DAY },
    ],
    dailyBudget: { limit: 40, windowMs: DAY },
  },
} as const;

type EndpointLimits = (typeof CHAT_RATE_LIMITS)[keyof typeof CHAT_RATE_LIMITS];

export interface EndpointLimiter {
  /** Per-visitor limits. Every request counts, valid or not. */
  hitVisitor(ip: string, now?: number): RateLimitResult;
  /** Site-wide daily budget. Only requests that will call the model count, so junk can't use it up. */
  spendBudget(now?: number): RateLimitResult;
}

export function createEndpointLimiter(limits: EndpointLimits): EndpointLimiter {
  const perVisitor = limits.perVisitor.map((window) => createRateLimiter(window));
  const budget = createRateLimiter({ ...limits.dailyBudget, maxKeys: 1 });
  return {
    hitVisitor(ip, now = Date.now()) {
      for (const limiter of perVisitor) {
        const result = limiter.hit(ip, now);
        if (!result.allowed) return { ...result, allowed: false, scope: "visitor" };
      }
      return { allowed: true, retryAfterSeconds: 0 };
    },
    spendBudget(now = Date.now()) {
      const result = budget.hit("site", now);
      if (!result.allowed) return { ...result, allowed: false, scope: "daily_budget" };
      return { allowed: true, retryAfterSeconds: 0 };
    },
  };
}
