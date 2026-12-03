// Validation for the chat endpoints' request bodies (issue #9).
// Pure functions, no Nitro auto-imports, so tests can import this file directly.
import type { UIMessage } from "ai";
import { z } from "zod";

export const CHAT_LIMITS = {
  /** Longest message a visitor can type (the chat box enforces the same limit). */
  userChars: 2000,
  /** Longest reply we accept back from the client (replies are capped at ~1,500 tokens). */
  assistantChars: 8000,
  /** Messages beyond this are malformed, not a long chat: 400. */
  maxMessages: 100,
  /** Only the most recent messages are sent to the model... */
  keepMessages: 20,
  /** ...as long as they fit in this many characters in total. */
  keepChars: 24000,
} as const;

export const CHAT_LOCALES = ["en", "fr"] as const;

const partSchema = z.looseObject({ type: z.string().max(100) });

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        id: z.string().max(200).optional(),
        // Only the visitor and the clone speak. A "system" turn is a forgery.
        role: z.enum(["user", "assistant"]),
        parts: z.array(partSchema).max(100),
      }),
    )
    .min(1)
    .max(CHAT_LIMITS.maxMessages),
  projectSlug: z.string().max(100).optional(),
  locale: z.enum(CHAT_LOCALES).optional(),
});

export type ChatBody = {
  messages: UIMessage[];
  projectSlug?: string;
  locale?: (typeof CHAT_LOCALES)[number];
};

export type ParseResult = { ok: true; body: ChatBody } | { ok: false; reason: string };

/**
 * Checks a chat request body and rebuilds the conversation from its text only.
 * - `lastRole`: who must have spoken last ("user" for a new question).
 * - `projectSlugs`: the allowed values of `projectSlug`.
 */
export function parseChatBody(
  raw: unknown,
  options: { projectSlugs: readonly string[]; lastRole?: "user" | "assistant" },
): ParseResult {
  const parsed = bodySchema.safeParse(raw);
  if (!parsed.success) return { ok: false, reason: "malformed body" };
  const { projectSlug, locale } = parsed.data;

  if (projectSlug !== undefined && !options.projectSlugs.includes(projectSlug)) {
    return { ok: false, reason: "unknown projectSlug" };
  }

  // Keep only text: tool calls, files, reasoning and metadata never go back to the model.
  const messages: UIMessage[] = [];
  for (const [index, message] of parsed.data.messages.entries()) {
    const texts: string[] = [];
    for (const part of message.parts) {
      if (part.type !== "text") continue;
      if (typeof part.text !== "string") return { ok: false, reason: "text part without text" };
      texts.push(part.text);
    }
    const text = texts.join("");
    const max = message.role === "user" ? CHAT_LIMITS.userChars : CHAT_LIMITS.assistantChars;
    if (text.length > max) return { ok: false, reason: `${message.role} message too long` };
    if (!text.trim()) continue;
    messages.push({ id: message.id ?? `m${index}`, role: message.role, parts: [{ type: "text", text }] });
  }

  if (messages.length === 0) return { ok: false, reason: "no text" };
  if (options.lastRole && messages.at(-1)!.role !== options.lastRole) {
    return { ok: false, reason: `last message must be from ${options.lastRole}` };
  }

  return { ok: true, body: { messages: keepRecent(messages), projectSlug, locale } };
}

/** The most recent messages that fit the limits. The model forgets the oldest turns of a long chat. */
function keepRecent(messages: UIMessage[]): UIMessage[] {
  const kept: UIMessage[] = [];
  let chars = 0;
  for (let i = messages.length - 1; i >= 0 && kept.length < CHAT_LIMITS.keepMessages; i--) {
    const message = messages[i]!;
    const length = message.parts.reduce((sum, part) => sum + (part.type === "text" ? part.text.length : 0), 0);
    if (kept.length > 0 && chars + length > CHAT_LIMITS.keepChars) break;
    chars += length;
    kept.unshift(message);
  }
  return kept;
}

/**
 * The visitor's IP for rate limiting.
 * Each reverse proxy appends the address it received the request from to X-Forwarded-For,
 * so with `trustedProxies` proxies in front of the server, the visitor is that many entries
 * from the end. Entries before it were written by the visitor and can be faked.
 * `trustedProxies` comes from NUXT_CHAT_TRUSTED_PROXIES (default 1); 0 = no proxy, use the
 * connection address. If it's set wrong, the daily caps still bound the cost.
 */
export function clientIp(
  forwardedFor: string | undefined,
  socketAddress: string | undefined,
  trustedProxies = 1,
): string {
  if (trustedProxies > 0) {
    const entries = forwardedFor?.split(",").map((entry) => entry.trim()).filter(Boolean) ?? [];
    const visitor = entries.at(-trustedProxies) ?? entries[0];
    if (visitor) return visitor;
  }
  return socketAddress || "unknown";
}

/**
 * Browsers send Sec-Fetch-Site on every request. Block other websites from calling the
 * chat from their pages. (Scripts can skip the header: the rate limits cover those.)
 */
export function isCrossSiteRequest(secFetchSite: string | undefined): boolean {
  return secFetchSite === "cross-site";
}
