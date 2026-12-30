import { describe, expect, it } from "vitest";
import { exists, listFiles, read } from "./helpers";

// Issue #22: the French version was dropped. The site is English only; the AI clone still
// answers in the visitor's language on its own (server/assets/prompts/system.md).
describe("English only (issue #22)", () => {
  const config = read("nuxt.config.ts");

  it("doesn't load @nuxtjs/i18n or keep locale files", () => {
    expect(config).not.toMatch(/@nuxtjs\/i18n|\bi18n:/);
    expect(read("package.json")).not.toMatch(/@nuxtjs\/i18n/);
    expect(exists("i18n")).toBe(false);
  });

  it("app code doesn't call the i18n API", () => {
    const i18nCall = /\buseI18n\(|\$t\(|\$tm\(|\$rt\(|\buseLocale\w*\(/;
    const offenders = listFiles("app", /\.(vue|ts)$/).filter((file) => i18nCall.test(read(file)));
    expect(offenders).toEqual([]);
  });

  it("old /fr URLs redirect permanently to the same English page", () => {
    // Quotes may be single or double (the formatter decides, issue #74).
    expect(config).toMatch(/["']\/fr["']:\s*\{\s*redirect:\s*\{\s*to:\s*["']\/["'],\s*statusCode:\s*301\s*\}/);
    expect(config).toMatch(/["']\/fr\/\*\*["']:\s*\{\s*redirect:\s*\{\s*to:\s*["']\/\*\*["'],\s*statusCode:\s*301\s*\}/);
    // Any other /fr rule would take precedence and send visitors somewhere else.
    const frRules = config.match(/["']\/fr[^"']*["']:/g)?.map((rule) => rule.replace(/["':]/g, ""));
    expect(frRules).toEqual(["/fr", "/fr/**"]);
  });

  it("the chat doesn't send the UI locale for follow-up suggestions", () => {
    expect(read("app/composables/useChatSuggestions.ts")).not.toMatch(/\blocale\b/);
  });
});
