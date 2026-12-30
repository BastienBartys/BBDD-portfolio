import { test as base, expect } from "@playwright/test";

// Every test page:
// - never reaches the chat API: the endpoints cost money on every call (AGENTS.md), and
//   these tests only check the UI;
// - fails on uncaught errors and console errors (a CSP violation, a hydration error, a
//   crashed component), which would otherwise pass unnoticed.
export const test = base.extend<{ pageErrors: string[] }>({
  pageErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(`console: ${message.text()}`);
      });
      await page.route("**/api/chat/**", (route) => route.abort());
      await page.route("**/api/chat", (route) => route.abort());
      await use(errors);
      expect(errors, "errors in the browser").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
