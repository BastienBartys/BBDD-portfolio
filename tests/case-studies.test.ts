import { describe, expect, it } from "vitest";
import { projects } from "../app/settings/projects";
import { exists, listFiles, read } from "./helpers";

// ARMoni and Debby Drago used to play the Holoffice video, and every page played its
// own video twice (issue #40). Videos are named after their page: /videos/<page>.mp4.
describe("case study media", () => {
  it.each(projects.map((p) => [p.slug, p] as const))("%s only shows its own video", (_slug, project) => {
    if (!project.caseStudyVideo) return;
    const page = project.ctaLink?.split("/").pop() ?? "";
    expect(project.caseStudyVideo, "video from another project").toMatch(new RegExp(`^/videos/${page}[.-]`));
    expect(exists(`public${project.caseStudyVideo}`), `public${project.caseStudyVideo}`).toBe(true);
  });

  it("the case study page only plays the project's own video, once", () => {
    const page = read("app/pages/projects/[slug].vue");
    expect(page.match(/<video\b/g)).toHaveLength(1);
    expect(page, "hard-coded video").not.toMatch(/src="\/videos\//);
  });

  it("no other page or component hard-codes a case study video", () => {
    const offenders = listFiles("app", /\.(vue|ts)$/).filter(
      (file) => file !== "app/settings/projects.ts" && /\/videos\//.test(read(file)),
    );
    expect(offenders).toEqual([]);
  });
});
