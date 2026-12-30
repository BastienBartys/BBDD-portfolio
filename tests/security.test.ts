import { describe, expect, it } from "vitest";
import { listFiles, read } from "./helpers";

// Issue #11: security headers come from nuxt-security (configured in nuxt.config.ts),
// and no component renders strings as HTML.
// Quotes in the source may be single or double (the formatter decides, issue #74).
describe("security", () => {
  const config = read("nuxt.config.ts");

  it("loads nuxt-security", () => {
    expect(config).toMatch(/modules:\s*\[[^\]]*["']nuxt-security["']/);
  });

  it("forbids framing and only runs scripts Nuxt rendered", () => {
    expect(config).toMatch(/["']frame-ancestors["']:\s*\["'none'"\]/);
    expect(config).toMatch(/["']script-src["']:\s*\[[^\]]*'strict-dynamic'[^\]]*'nonce-\{\{nonce\}\}'/);
    expect(config).toMatch(/["']object-src["']:\s*\["'none'"\]/);
  });

  it("no component uses v-html (also an ESLint error)", () => {
    expect(listFiles("app", /\.vue$/).filter((file) => /\sv-html=/.test(read(file)))).toEqual([]);
    expect(read("eslint.config.mjs")).toMatch(/["']vue\/no-v-html["']:\s*["']error["']/);
  });
});
