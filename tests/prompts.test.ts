import type { ModelMessage } from "ai";
import { describe, expect, it } from "vitest";
import { SUGGESTIONS_REQUEST, suggestionsMessages } from "../server/utils/suggestionsMessages";
import { projects } from "../app/settings/projects";
import { read } from "./helpers";

// The AI clone's rules (issue #21). These are the regressions a prompt edit can bring back.
const system = read("server/assets/prompts/system.md");

describe("AI clone prompt (server/assets/prompts/system.md)", () => {
  it("allows the light markdown the chat renders, and doesn't also forbid it", () => {
    expect(system).toMatch(/light markdown/i);
    expect(system).not.toMatch(/no markdown/i);
  });

  it("forbids inventing facts and points binding questions to the real Bastien", () => {
    expect(system).toMatch(/Never invent/);
    expect(system).toMatch(/AI clone/);
    expect(system).toMatch(/email/i);
  });

  it("answers in the visitor's language instead of guessing French", () => {
    expect(system).toMatch(/language the visitor writes in/);
    expect(system).not.toMatch(/Prefer French/);
  });
});

describe("Holoffice wording", () => {
  // Blaming an investor in a public chatbot is a reputational risk (issue #21, point 2).
  it.each(["server/assets/prompts/projects/holoffice.md", "app/components/CaseStudy-WriteupHoloffice.vue"])(
    "%s doesn't blame the investor",
    (file) => {
      expect(read(file)).not.toMatch(/investor/i);
    },
  );
});

describe("follow-up suggestions", () => {
  it("send the case study's project so follow-ups stay on it", () => {
    expect(read("app/composables/useChatSuggestions.ts")).toMatch(/projectSlug: toValue\(options\.projectSlug\)/);
    expect(read("server/api/chat/suggestions.post.ts")).toMatch(/buildSuggestionsPrompt\(locale, projectSlug\)/);
  });
});

describe("private life (issue #21, point 3)", () => {
  it("the clone keeps relationships private", () => {
    expect(system).toMatch(/PRIVATE LIFE/);
    expect(system).toMatch(/Never mention Bastien's relationships/);
  });

  it.each(["app/settings/projects.ts", "server/assets/prompts/projects/debby-drago.md"])(
    "%s doesn't mention a partner",
    (file) => {
      expect(read(file)).not.toMatch(/fianc|girlfriend|wife/i);
    },
  );
});

describe("suggestions request (issue #58)", () => {
  // Gemini refuses a conversation that ends with the model's own turn.
  it("ends the conversation with a user turn", () => {
    const conversation: ModelMessage[] = [
      { role: "user", content: "What was hard?" },
      { role: "assistant", content: "Testing with dispatch operators." },
    ];
    const sent = suggestionsMessages(conversation);
    expect(sent.at(-1)).toEqual({ role: "user", content: SUGGESTIONS_REQUEST });
    expect(sent.slice(0, -1)).toEqual(conversation);
  });

  it("is what the endpoint sends", () => {
    expect(read("server/api/chat/suggestions.post.ts")).toMatch(/messages: suggestionsMessages\(/);
  });
});

describe("current page", () => {
  // On a case study, "what was your scope on this project?" got "which project?" back:
  // the clone had the project's notes but wasn't told the visitor was on its page.
  const builder = read("server/utils/buildSystemPrompt.ts");

  it("the chat sends the case study's project with every message", () => {
    expect(read("app/composables/useChat.ts")).toMatch(/body: projectSlug \? \{ projectSlug \}/);
    expect(read("app/pages/projects/[slug].vue")).toMatch(/:project-slug="project\.slug"/);
  });

  it("the system prompt tells the clone which page the visitor is on", () => {
    expect(builder).toMatch(/currentPageContext\(projectSlug\)/);
    expect(builder).toMatch(/without asking which project they mean/);
  });

  it("names each project as the site does", () => {
    const block = builder.match(/PROJECT_NAMES[^{]*\{([^}]*)\}/)?.[1] ?? "";
    const names = Object.fromEntries(
      [...block.matchAll(/["']?([\w-]+)["']?:\s*["']([^"']+)["']/g)].map((m) => [m[1], m[2]]),
    );
    expect(names).toEqual(Object.fromEntries(projects.map((p) => [p.slug, p.company])));
  });
});
