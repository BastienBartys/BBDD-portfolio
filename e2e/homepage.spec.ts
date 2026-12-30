import { projects } from "../app/settings/projects";
import { expect, test } from "./fixtures";

test.describe("homepage", () => {
  test.beforeEach(async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
  });

  test("renders every section", async ({ page }) => {
    await expect(page).toHaveTitle(/Bastien Bartys/);
    await expect(page.locator("h1#hero-title")).toBeVisible();
    for (const id of ["hero", "work", "testimonials", "more-work", "about", "contact"]) {
      await expect(page.locator(`#${id}`), `#${id}`).toBeAttached();
    }
    await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(1);
  });

  test("links each Selected Work card to its case study", async ({ page }) => {
    const caseStudies = projects.filter((p) => !p.isSideProject && p.ctaLink);
    for (const project of caseStudies) {
      await expect(page.locator(`#work a[href="${project.ctaLink}"]`), project.slug).toHaveCount(1);
    }
  });

  test("side projects without a page are plain cards, not links (issue #70)", async ({ page }) => {
    const side = projects.filter((p) => p.isSideProject);
    const withPage = side.filter((p) => p.ctaLink);
    await expect(page.locator("#more-work article")).toHaveCount(side.length);
    await expect(page.locator("#more-work a")).toHaveCount(withPage.length);
    await expect(page.locator("#more-work").getByText("Coming soon")).toHaveCount(side.length - withPage.length);
  });

  test("the header turns into a pill once the hero is gone, and back at the top", async ({ page }) => {
    const header = page.locator("header.hero-header");
    await expect(header).toHaveAttribute("data-state", "strip");

    await page.evaluate(() => {
      const hero = document.getElementById("hero")!;
      window.scrollTo(0, hero.offsetTop + hero.offsetHeight + 200);
    });
    await expect(header).toHaveAttribute("data-state", "pill");

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(header).toHaveAttribute("data-state", "strip");
  });

  test("project tags stop scrolling when the window gets wide again", async ({ page }) => {
    // Narrow: at least one card's pills don't fit on one line, so they run as a marquee.
    await page.setViewportSize({ width: 380, height: 800 });
    await expect(page.locator("#work .project-tags").first()).toBeAttached();

    // Wide: every card shows the plain, wrapping list again.
    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(page.locator("#work .project-tags")).toHaveCount(0);
  });
});
