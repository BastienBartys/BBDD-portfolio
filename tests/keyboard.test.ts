import { describe, expect, it } from "vitest";
import { listFiles, read } from "./helpers";

// Page-wide key listeners (on window or document) fire whatever has focus, so they
// easily hijack Space/Enter on buttons and links (issue #13). Handle keys on the
// element itself (@keydown on the control) instead.
// Files allowed to listen page-wide, and why:
const ALLOWED: Record<string, string> = {
  "app/components/ChessFlashScreen.vue": "Escape skips the intro overlay while it covers the page",
};

const GLOBAL_KEY_LISTENER = /\b(window|document)\s*\.\s*addEventListener\(\s*["'`]key(down|up|press)["'`]/;

describe("keyboard", () => {
  it("has no page-wide key listeners outside the allowed list", () => {
    const offenders = listFiles("app", /\.(vue|ts)$/).filter(
      (file) => !(file in ALLOWED) && GLOBAL_KEY_LISTENER.test(read(file)),
    );
    expect(offenders, "page-wide keydown/keyup listeners (see issue #13)").toEqual([]);
  });

  it("allowed listeners only handle Escape", () => {
    for (const file of Object.keys(ALLOWED)) {
      const keys = [...read(file).matchAll(/\.key\s*===?\s*["'`]([^"'`]+)["'`]/g)].map((m) => m[1]);
      expect(keys, file).toEqual(["Escape"]);
    }
  });
});
