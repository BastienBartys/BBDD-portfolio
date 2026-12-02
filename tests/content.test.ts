import { describe, expect, it } from "vitest";
import { projects } from "../app/settings/projects";
import { LOCALES, exists, expectOnlyKnown, getKey, listFiles, loadLocale, promptSlugs, read } from "./helpers";

// Known gaps tracked in GitHub issues. When you fix one, remove it here:
// the test fails until you do, so this list never goes stale.
const KNOWN_MISSING_PROMPTS: Record<string, string> = {
  seve: "#8 Sève chat always fails: missing prompt file seve.md",
};

const slugs = promptSlugs();
const PROMPTS = "server/assets/prompts";

describe("AI prompts", () => {
  it("has the shared base prompts", () => {
    for (const name of ["system", "personal", "general"]) {
      expect(exists(`${PROMPTS}/${name}.md`), `${PROMPTS}/${name}.md`).toBe(true);
    }
  });

  it("has a prompt file for every slug in PROJECT_SLUGS", () => {
    const missing = slugs.filter((slug) => !exists(`${PROMPTS}/projects/${slug}.md`));
    const { unexpected, fixed } = expectOnlyKnown(missing, KNOWN_MISSING_PROMPTS);
    expect(unexpected, "PROJECT_SLUGS entries without a prompt file").toEqual([]);
    expect(fixed, "fixed: remove these from KNOWN_MISSING_PROMPTS").toEqual([]);
  });

  it("has no prompt file the chat can't reach", () => {
    const orphans = listFiles(`${PROMPTS}/projects`, /\.md$/)
      .map((file) => file.split("/").pop()!.replace(/\.md$/, ""))
      .filter((slug) => !slugs.includes(slug));
    expect(orphans, "prompt files not listed in PROJECT_SLUGS").toEqual([]);
  });
});

describe("projects (app/settings/projects.ts)", () => {
  it("has unique slugs", () => {
    const all = projects.map((p) => p.slug);
    expect(all.filter((slug, i) => all.indexOf(slug) !== i)).toEqual([]);
  });

  it.each(projects.map((p) => [p.slug, p] as const))("%s is known to the AI chat", (slug) => {
    expect(slugs).toContain(slug);
  });

  it.each(projects.map((p) => [p.slug, p] as const))("%s links to pages that exist", (_slug, project) => {
    for (const link of [project.ctaLink, project.previewCaseStudyLink]) {
      if (!link?.startsWith("/")) continue;
      const path = link.split(/[?#]/)[0]!.replace(/\/$/, "");
      const candidates = [`app/pages${path}.vue`, `app/pages${path}/index.vue`];
      expect(candidates.some(exists), `${link} → ${candidates.join(" or ")}`).toBe(true);
    }
  });

  it.each(projects.map((p) => [p.slug, p] as const))("%s has its image", (_slug, project) => {
    expect(exists(`public${project.imageSrc}`), `public${project.imageSrc}`).toBe(true);
  });

  it.each(projects.map((p) => [p.slug] as const))("%s has starter chat suggestions in every locale", (slug) => {
    for (const code of LOCALES) {
      const items = getKey(loadLocale(code), `case_study_chat.suggestions.${slug}`);
      expect(Array.isArray(items) && items.length > 0, `${code}: case_study_chat.suggestions.${slug}`).toBe(true);
    }
  });
});

describe("case study pages (app/pages/projects)", () => {
  const pages = listFiles("app/pages/projects", /\.vue$/);

  it.each(pages.map((page) => [page]))("%s uses a project slug the chat and settings know", (page) => {
    const used = [...read(page).matchAll(/project-slug="([^"]+)"/g)].map((m) => m[1]!);
    expect(used.length, "no <CaseStudyChat project-slug> found").toBeGreaterThan(0);
    for (const slug of used) {
      expect(slugs, `${page}: project-slug="${slug}" not in PROJECT_SLUGS`).toContain(slug);
      expect(projects.map((p) => p.slug), `${page}: "${slug}" not in projects.ts`).toContain(slug);
    }
  });
});
