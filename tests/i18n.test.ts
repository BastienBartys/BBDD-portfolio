import { describe, expect, it } from "vitest";
import { LOCALES, expectOnlyKnown, getKey, leafKeys, listFiles, loadLocale, read } from "./helpers";

// Known gaps tracked in GitHub issues. When you fix one, remove it here:
// the test fails until you do, so this list never goes stale.
const KNOWN_MISSING_IN_FR: Record<string, string> = {
  "seve.modal_title": "#10 leftover Sève password gate strings",
  "seve.placeholder": "#10 leftover Sève password gate strings",
  "seve.error": "#10 leftover Sève password gate strings",
  "seve.submit": "#10 leftover Sève password gate strings",
  "seve.placeholder_content": "#10 leftover Sève password gate strings",
};

const messages = Object.fromEntries(LOCALES.map((code) => [code, loadLocale(code)]));

/** Literal keys passed to $t(), t(), $te(), te(), tm() in app code. Dynamic keys (template literals) are skipped. */
function usedKeys(): { key: string; file: string }[] {
  const call = /(?<![\w.])\$?(?:t|te|tm)\(\s*(["'])([\w.-]+)\1/g;
  return listFiles("app", /\.(vue|ts)$/).flatMap((file) =>
    [...read(file).matchAll(call)].map((m) => ({ key: m[2]!, file })),
  );
}

describe("translations", () => {
  it("finds translation keys in the app (sanity check for the scanner)", () => {
    expect(usedKeys().length).toBeGreaterThan(5);
  });

  it.each(LOCALES.map((code) => [code]))("%s defines every key the app uses", (code) => {
    const missing = usedKeys()
      .filter(({ key }) => getKey(messages[code]!, key) === undefined)
      .map(({ key, file }) => `${key} (${file})`);
    expect(missing).toEqual([]);
  });

  it("fr has every key en has", () => {
    const fr = new Set(leafKeys(messages.fr!));
    const missing = leafKeys(messages.en!).filter((key) => !fr.has(key));
    const { unexpected, fixed } = expectOnlyKnown(missing, KNOWN_MISSING_IN_FR);
    expect(unexpected, "keys in en.yml missing from fr.yml").toEqual([]);
    expect(fixed, "fixed: remove these from KNOWN_MISSING_IN_FR").toEqual([]);
  });

  it("en has every key fr has", () => {
    const en = new Set(leafKeys(messages.en!));
    expect(leafKeys(messages.fr!).filter((key) => !en.has(key))).toEqual([]);
  });

  it.each(LOCALES.map((code) => [code]))("%s has no empty strings", (code) => {
    const empty = leafKeys(messages[code]!).filter((key) => getKey(messages[code]!, key) === "");
    expect(empty).toEqual([]);
  });
});
