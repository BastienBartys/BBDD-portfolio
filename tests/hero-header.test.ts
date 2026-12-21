import { describe, expect, it } from "vitest";
import { heroVisibility } from "../app/utils/heroHeader";
import { read } from "./helpers";

// The homepage header: the hero's top strip, then a pill while the hero is out of view
// (Section-Header.vue, app/utils/heroHeader.ts).
describe("hero header", () => {
  it("docks as soon as the hero is back in view, and condenses once it is gone above", () => {
    expect(heroVisibility(true, 40)).toBe("dock");
    expect(heroVisibility(false, -10)).toBe("condense");
    expect(heroVisibility(false, 900)).toBe(null); // below the viewport: not a case on this page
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
