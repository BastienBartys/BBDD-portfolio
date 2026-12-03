import { describe, expect, it } from "vitest";
import {
  isControlFocused,
  isScrolledToBottom,
  isTextField,
  shouldSpaceScrollToTop,
  type SpaceShortcutState,
} from "../app/utils/backToTop";
import { listFiles, read } from "./helpers";

// Page-wide key listeners (on window or document) fire whatever has focus, so they
// easily hijack Space/Enter on buttons and links (issue #13). Handle keys on the
// element itself (@keydown on the control) instead, or guard them like the footer does.
// Files allowed to listen page-wide, and why:
const ALLOWED: Record<string, string> = {
  "app/components/ChessFlashScreen.vue": "Escape skips the intro overlay while it covers the page",
  "app/components/Section-Footer.vue": "Space at the bottom of the page goes back to the top (app/utils/backToTop.ts)",
};

const GLOBAL_KEY_LISTENER = /\b(window|document)\s*\.\s*addEventListener\(\s*["'`]key(down|up|press)["'`]/;

describe("page-wide key listeners", () => {
  it("only exist in the allowed files", () => {
    const offenders = listFiles("app", /\.(vue|ts)$/).filter(
      (file) => !(file in ALLOWED) && GLOBAL_KEY_LISTENER.test(read(file)),
    );
    expect(offenders, "page-wide keydown/keyup listeners (see issue #13)").toEqual([]);
  });

  it("the intro screen only handles Escape", () => {
    const file = "app/components/ChessFlashScreen.vue";
    const keys = [...read(file).matchAll(/\.key\s*===?\s*["'`]([^"'`]+)["'`]/g)].map((m) => m[1]);
    expect(keys).toEqual(["Escape"]);
  });

  it("the footer goes through the guarded Space shortcut", () => {
    expect(read("app/components/Section-Footer.vue")).toContain("shouldSpaceScrollToTop(");
  });
});

describe("Space → back to top (app/utils/backToTop.ts)", () => {
  // Plain Space, nothing focused, at the bottom: the case the shortcut is for.
  const base: SpaceShortcutState = {
    code: "Space",
    altKey: false,
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    defaultPrevented: false,
    controlFocused: false,
    atBottom: true,
  };

  it("goes to the top at the bottom of the page when nothing is focused", () => {
    expect(shouldSpaceScrollToTop(base)).toBe(true);
  });

  it("leaves Space to scroll down when the page isn't at the bottom", () => {
    expect(shouldSpaceScrollToTop({ ...base, atBottom: false })).toBe(false);
  });

  it("leaves Space to press a focused button, link or text field", () => {
    expect(shouldSpaceScrollToTop({ ...base, controlFocused: true })).toBe(false);
  });

  it.each(["altKey", "ctrlKey", "metaKey", "shiftKey"] as const)("ignores Space with %s", (modifier) => {
    expect(shouldSpaceScrollToTop({ ...base, [modifier]: true })).toBe(false);
  });

  it("ignores other keys and keys another handler already used", () => {
    expect(shouldSpaceScrollToTop({ ...base, code: "Enter" })).toBe(false);
    expect(shouldSpaceScrollToTop({ ...base, defaultPrevented: true })).toBe(false);
  });

  it("detects the bottom of the page, with a little tolerance for rounding", () => {
    expect(isScrolledToBottom(1000, 800, 1800)).toBe(true);
    expect(isScrolledToBottom(999, 800, 1800)).toBe(true);
    expect(isScrolledToBottom(900, 800, 1800)).toBe(false);
    expect(isScrolledToBottom(0, 800, 600)).toBe(true); // page shorter than the screen
  });

  describe("what counts as a focused control", () => {
    const el = (tagName: string, extra: { type?: string; isContentEditable?: boolean } = {}) => ({
      tagName,
      isContentEditable: false,
      ...extra,
    });
    const body = el("BODY");

    it("ignores the body and no focus at all", () => {
      expect(isControlFocused(body, body, null)).toBe(false);
      expect(isControlFocused(null, body, null)).toBe(false);
    });

    it("counts a button or link reached with the keyboard", () => {
      expect(isControlFocused(el("BUTTON"), body, null)).toBe(true);
      expect(isControlFocused(el("A"), body, null)).toBe(true);
    });

    it("ignores a button that got focus from a mouse click", () => {
      const button = el("BUTTON");
      expect(isControlFocused(button, body, button)).toBe(false);
    });

    it("always counts text fields, even clicked ones", () => {
      for (const field of [el("TEXTAREA"), el("INPUT"), el("INPUT", { type: "email" }), el("SELECT"), el("DIV", { isContentEditable: true })]) {
        expect(isControlFocused(field, body, field), field.tagName).toBe(true);
      }
    });

    it("treats checkboxes and input buttons as controls, not text fields", () => {
      expect(isTextField(el("INPUT", { type: "checkbox" }))).toBe(false);
      expect(isTextField(el("INPUT", { type: "submit" }))).toBe(false);
      const box = el("INPUT", { type: "checkbox" });
      expect(isControlFocused(box, body, box)).toBe(false);
    });
  });
});
