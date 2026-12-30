import { describe, expect, it } from "vitest";
import { listFiles, read } from "./helpers";
import { DESIGN_WIDTH, viewportContent, viewportScaleScript } from "../app/utils/viewportScale";

// Phones narrower than the 440px Figma frame get that layout scaled down to fit
// (app/utils/viewportScale.ts). Issue #14 removed an older version that ran after
// hydration (the page jumped) and forced 432px on every screen: these tests keep the
// new one to phones only, set from one place, and never block pinch-zoom.
describe("viewport", () => {
  it("scales only screens narrower than the design width", () => {
    expect(DESIGN_WIDTH).toBe(440);
    expect(viewportContent(360)).toBe("width=440, initial-scale=0.818");
    expect(viewportContent(390)).toBe("width=440, initial-scale=0.886");
    expect(viewportContent(440)).toBe("width=device-width, initial-scale=1");
    expect(viewportContent(768)).toBe("width=device-width, initial-scale=1");
    expect(viewportContent(0)).toBe("width=device-width, initial-scale=1");
  });

  it("the inline script applies the same rule", () => {
    for (const [width, height, landscape] of [[360, 780, false], [390, 844, false], [768, 1024, false], [390, 844, true]] as const) {
      const meta = {
        content: "",
        setAttribute(_: string, value: string) {
          this.content = value;
        },
      };
      const document = { querySelector: () => meta };
      const window = { matchMedia: () => ({ matches: landscape }), addEventListener: () => {} };
      const screen = { width, height };
      new Function("document", "window", "screen", viewportScaleScript)(document, window, screen);
      expect(meta.content).toBe(viewportContent(landscape ? height : width));
    }
  });

  it("never disables pinch-zoom", () => {
    for (const width of [320, 360, 414, 1024]) {
      expect(viewportContent(width)).not.toMatch(/maximum-scale|user-scalable/);
    }
  });

  it("only utils/viewportScale.ts touches the viewport meta tag", () => {
    const offenders = listFiles("app", /\.(vue|ts)$/).filter(
      (file) => /meta\[name=["']viewport["']\]/.test(read(file)) && !file.replace(/\\/g, "/").endsWith("utils/viewportScale.ts"),
    );
    expect(offenders, "files that touch <meta name=viewport>").toEqual([]);
  });

  it("nuxt.config does not set a fixed-width viewport", () => {
    expect(read("nuxt.config.ts")).not.toMatch(/viewport[^\n]*width=\d/);
  });
});
