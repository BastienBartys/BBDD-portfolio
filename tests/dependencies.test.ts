import { describe, expect, it } from "vitest";
import { listFiles, read } from "./helpers";

// The chat's AI packages only work at matching versions (issue #61).
describe("AI SDK packages", () => {
  const lockfile = read("pnpm-lock.yaml");
  const versions = (name: string) =>
    [...new Set([...lockfile.matchAll(new RegExp(`^ {2}'?${name.replace("/", "\\/")}@(\\d+\\.\\d+\\.\\d+)`, "gm"))].map((m) => m[1]!))];

  it("installs a single version of ai", () => {
    // @ai-sdk/vue and the OpenRouter provider each depend on ai: a mismatch installs two.
    expect(versions("ai")).toHaveLength(1);
  });

  it("keeps @ai-sdk/vue and the OpenRouter provider on the same ai major", () => {
    const aiMajor = versions("ai")[0]!.split(".")[0];
    expect(lockfile).toMatch(new RegExp(`'@openrouter/ai-sdk-provider@[^']*\\(ai@${aiMajor}\\.`));
    expect(versions("@ai-sdk/vue")).toHaveLength(1);
  });

  it("uses no API deprecated in ai 7", () => {
    const sources = [...listFiles("server", /\.ts$/), ...listFiles("app", /\.(ts|vue)$/)];
    for (const file of sources) {
      const source = read(file);
      expect(source, file).not.toMatch(/\bgenerateObject\(|\.toUIMessageStreamResponse\(|new Chat\(/);
    }
  });
});
