import { expect, test } from "./fixtures";

// Phones narrower than 440px get the 440px layout scaled down (app/utils/viewportScale.ts).
// The unit tests check the rule; these check that a phone browser really applies it.
// Chromium only honours the viewport meta tag when it emulates a mobile device.
const phone = (width: number, height: number) => ({
  viewport: { width, height },
  screen: { width, height },
  isMobile: true,
  hasTouch: true,
  deviceScaleFactor: 3,
});

test.describe("on a 360px phone", () => {
  test.use(phone(360, 780));

  test("lays out the 440px design, scaled down to fit", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('meta[name="viewport"]')).toHaveAttribute("content", "width=440, initial-scale=0.818");
    expect(await page.evaluate(() => document.documentElement.clientWidth)).toBe(440);
  });

  test("has no sideways scroll", async ({ page }) => {
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test.describe("on a 768px tablet", () => {
  test.use(phone(768, 1024));

  test("keeps the normal responsive viewport", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator('meta[name="viewport"]')).toHaveAttribute("content", "width=device-width, initial-scale=1");
    expect(await page.evaluate(() => document.documentElement.clientWidth)).toBe(768);
  });
});
