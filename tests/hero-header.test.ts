import { describe, expect, it } from "vitest";
import { handoff, PILL_TOP, shouldCondense } from "../app/utils/heroHeader";
import { read } from "./helpers";

// The homepage header morphs from the hero's top strip into a pinned pill
// (Section-Header.vue, app/utils/heroHeader.ts).
describe("hero header handoff", () => {
  it("condenses once the strip's top passes the pill line", () => {
    expect(shouldCondense(40, 16)).toBe(false);
    expect(shouldCondense(16, 16)).toBe(false);
    expect(shouldCondense(15, 16)).toBe(true);
    expect(shouldCondense(-300, 12)).toBe(true);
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
