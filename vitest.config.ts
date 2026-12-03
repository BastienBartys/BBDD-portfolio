import { defineConfig } from "vitest/config";

// Plain Node tests: they read the repo's content files (projects, prompts, translations)
// and check that they stay consistent. No Nuxt runtime needed.
// For tests that need Nuxt (API routes, components), add @nuxt/test-utils.
export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
