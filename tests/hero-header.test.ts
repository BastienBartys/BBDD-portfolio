import { describe, expect, it } from "vitest";
import { condenseLine, handoff, PILL_TOP, shouldCondense } from "../app/utils/heroHeader";
import { read } from "./helpers";

// The homepage header morphs from the hero's top strip into a pinned pill
// (Section-Header.vue, app/utils/heroHeader.ts).
describe("hero header handoff", () => {
  it("condenses once half the strip has passed the pill line, and docks at the same point", () => {
    // 80px strip, pill 16px from the top: the line is at -24px.
    expect(condenseLine(16, 80)).toBe(-24);
    expect(shouldCondense(20, 16, 80)).toBe(false); // page at the top
    expect(shouldCondense(15, 16, 80)).toBe(false); // just started scrolling: still the strip
    expect(shouldCondense(-24, 16, 80)).toBe(false);
    expect(shouldCondense(-25, 16, 80)).toBe(true);
    expect(shouldCondense(-300, 12, 68)).toBe(true);
  });

  it("only travels half a strip when it switches on a normal scroll", () => {
    // Condensing: from the strip at the line to the pill.
    expect(handoff(condenseLine(16, 80), 16, 64)).toEqual({ kind: "slide", y: -40 });
    // Docking: from the pill back to the strip at the line.
    expect(handoff(16, condenseLine(16, 80), 64)).toEqual({ kind: "slide", y: 40 });
  });

  it("glides a few px on a normal scroll", () => {
    expect(handoff(10, 16, 56)).toEqual({ kind: "slide", y: -6 });
    expect(handoff(16, 22, 80)).toEqual({ kind: "slide", y: -6 });
  });

  it("drops in instead of flying across the screen after a jump", () => {
    expect(handoff(-500, 16, 56)).toEqual({ kind: "drop" });
    expect(handoff(-60, 16, 56)).toEqual({ kind: "drop" });
    expect(handoff(16, 400, 56)).toEqual({ kind: "drop" });
  });

  it("PILL_TOP matches --header-pill-top in main.css", () => {
    const css = read("app/styles/main.css");
    expect(css).toContain(`--header-pill-top: ${PILL_TOP.base}px;`);
    expect(css).toContain(`--header-pill-top: ${PILL_TOP.sm}px;`);
  });
});

describe("homepage section ids", () => {
  it("every homepage section keeps its anchor id", () => {
    const ids: Record<string, string> = {
      hero: "app/components/Section-Hero.vue",
      work: "app/components/Section-Project.vue",
      "more-work": "app/components/Section-SideProjects.vue",
      testimonials: "app/components/Section-Testimonials.vue",
      about: "app/components/Section-About.vue",
      contact: "app/components/Section-Footer.vue",
    };
    for (const [id, file] of Object.entries(ids)) expect(read(file), file).toContain(`id="${id}"`);
  });

  it("there is a single main nav", () => {
    expect(read("app/components/Section-Header.vue").match(/aria-label="Main"/g)).toHaveLength(1);
  });
});
