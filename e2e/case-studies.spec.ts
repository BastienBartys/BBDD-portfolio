import { projects } from "../app/settings/projects";
import { expect, test } from "./fixtures";

const caseStudies = projects.filter((p) => p.ctaLink?.startsWith("/projects/"));
const hidden = projects.filter((p) => !p.ctaLink);

for (const project of caseStudies) {
  test(`${project.slug}: the case study page loads with its chat`, async ({ page }) => {
    const response = await page.goto(project.ctaLink!);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(new RegExp(`^${project.company} Case Study`));
    await expect(page.locator("h1#case-study-title")).toBeAttached();

    // The chat UI only: the API is blocked in e2e/fixtures.ts.
    const input = page.locator("#case-study-chat-input");
    await input.scrollIntoViewIfNeeded();
    await input.focus();
    await expect(input).toBeFocused();
  });
}

for (const project of hidden) {
  test(`${project.slug}: has no page yet (issue #70)`, async ({ request }) => {
    const response = await request.get(`/projects/${project.slug}`);
    expect(response.status()).toBe(404);
  });
}

test("old URLs redirect to the English case study pages", async ({ request }) => {
  const redirects: Record<string, string> = {
    "/fr": "/",
    "/fr/projects/holoffice": "/projects/holoffice",
    "/holoffice": "/projects/holoffice",
    "/armoni": "/projects/armoni",
  };
  for (const [from, to] of Object.entries(redirects)) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), from).toBeGreaterThanOrEqual(301);
    expect(response.status(), from).toBeLessThanOrEqual(308);
    expect(new URL(response.headers().location!, "http://x").pathname, from).toBe(to);
  }
});
