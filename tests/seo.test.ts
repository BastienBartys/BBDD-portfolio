import { describe, expect, it } from "vitest";
import { projects } from "../app/settings/projects";
import { exists, read } from "./helpers";

// Issue #23: pages had one fixed <title>, case studies shared the homepage's link preview,
// and there was no sitemap or canonical URL.
describe("SEO", () => {
  const app = read("app/app.vue");
  const caseStudy = read("app/pages/projects/[slug].vue");
  const config = read("nuxt.config.ts");

  it("the titleTemplate keeps each page's own title", () => {
    const template = app.match(/titleTemplate:\s*(.+)/)?.[1] ?? "";
    expect(template, "titleTemplate must use the page title").toMatch(/\$\{title\}|%s/);
  });

  it("app.vue sets a canonical link, og:url and og:locale", () => {
    expect(app).toMatch(/rel:\s*'canonical'/);
    expect(app).toMatch(/ogUrl:\s*pageUrl/);
    // English only since issue #22.
    expect(app).toMatch(/ogLocale:\s*'en_GB'/);
  });

  it("case studies set their own social card title, description and image", () => {
    for (const key of ["ogTitle", "ogDescription", "ogImage", "twitterTitle", "twitterImage"]) {
      expect(caseStudy, key).toMatch(new RegExp(`\\b${key}:`));
    }
    expect(caseStudy).toMatch(/project\.value\.imageSrc/);
  });

  it.each(projects.map((p) => [p.slug, p] as const))("%s has a thumbnail for its link preview", (_slug, project) => {
    expect(exists(`public${project.imageSrc}`), `public${project.imageSrc}`).toBe(true);
  });

  it("has a site URL and a sitemap that robots.txt points to", () => {
    expect(config).toMatch(/modules:\s*\[[^\]]*["']@nuxtjs\/sitemap["']/);
    expect(config).toMatch(/url:\s*["']https:\/\/bastienbartys\.com["']/);
    // Case study URLs come from projects.ts, so a new project is listed automatically.
    expect(config).toMatch(/urls:\s*projects/);
    // One locale, so one sitemap: /sitemap.xml, not a /sitemap_index.xml of per-locale sitemaps.
    expect(read("public/robots.txt")).toMatch(/^Sitemap: https:\/\/bastienbartys\.com\/sitemap\.xml$/m);
    expect(config).not.toMatch(/_i18nTransform/);
  });
});
