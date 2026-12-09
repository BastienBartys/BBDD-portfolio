import { describe, expect, it } from "vitest";
import { listFiles, read } from "./helpers";

// Mistakes that render silently: Tailwind ignores unknown classes, and Vue accepts
// bindings that do nothing (issue #15).
const MISTAKES: Record<string, RegExp> = {
  "font-[<size>] sets font-family or weight, not size: use text-[<size>]": /\bfont-\[\d+(?:px|rem|em)\]/,
  "font-leading-* is not a Tailwind class: use leading-*": /\bfont-leading-/,
  "border-color-[...] is not a Tailwind class: use border-[<color>]": /\bborder-color-\[/,
  ":class with the same empty string on both sides does nothing": /:class="[^"]*\?\s*''\s*:\s*''"/,
};

const files = listFiles("app", /\.vue$/);

describe("component markup", () => {
  it.each(Object.entries(MISTAKES))("%s", (_rule, pattern) => {
    expect(files.filter((file) => pattern.test(read(file)))).toEqual([]);
  });

  it("Section-Separator has no id (it appears many times per page)", () => {
    expect(read("app/components/Section-Separator.vue")).not.toMatch(/\bid="/);
  });
});
