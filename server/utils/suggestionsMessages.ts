// What the suggestions endpoint sends to the model (issue #58).
// Pure, no Nitro auto-imports, so tests can import this file directly.
import type { ModelMessage } from "ai";

/** The closing request. The suggestions prompt says it comes from the site, not the visitor. */
export const SUGGESTIONS_REQUEST = "Suggest the next 3 questions.";

/**
 * The conversation ends with the clone's reply, and Gemini refuses a request that ends with
 * the model's own turn ("assistant prefill"). End it with a short user turn instead.
 */
export function suggestionsMessages(conversation: ModelMessage[]): ModelMessage[] {
  return [...conversation, { role: "user", content: SUGGESTIONS_REQUEST }];
}
