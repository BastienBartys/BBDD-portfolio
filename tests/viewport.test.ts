import { describe, expect, it } from "vitest";
import { listFiles, read } from "./helpers";

// The page must keep Nuxt's default viewport (width=device-width, initial-scale=1).
// A script that rewrote it to a fixed 432px width shrank the site on most phones and
// made the page jump after hydration (issue #14). Fix narrow layouts with CSS instead.
describe("viewport", () => {
  it("no code rewrites the viewport meta tag", () => {
    const offenders = listFiles("app", /\.(vue|ts)$/).filter((file) =>
      /meta\[name=["']viewport["']\]/.test(read(file)),
    );
    expect(offenders, "files that touch <meta name=viewport> (see issue #14)").toEqual([]);
  });

  it("nuxt.config does not set a fixed-width viewport", () => {
    expect(read("nuxt.config.ts")).not.toMatch(/viewport[^\n]*width=\d/);
  });
});
