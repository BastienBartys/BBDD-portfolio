import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";

export const root = resolve(import.meta.dirname, "..");

export const read = (path: string) => readFileSync(join(root, path), "utf8");
export const exists = (path: string) => existsSync(join(root, path));

/** All files under `dir` (relative to the repo root) whose name matches `pattern`. */
export function listFiles(dir: string, pattern: RegExp): string[] {
  const out: string[] = [];
  const walk = (abs: string) => {
    for (const name of readdirSync(abs)) {
      const full = join(abs, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (pattern.test(name)) out.push(relative(root, full).replaceAll("\\", "/"));
    }
  };
  walk(join(root, dir));
  return out.sort();
}

/**
 * The slugs the AI chat knows about. Read from source because buildSystemPrompt.ts
 * calls Nitro's useStorage() at import time, so it can't be imported outside Nuxt.
 */
export function promptSlugs(): string[] {
  const src = read("server/utils/buildSystemPrompt.ts");
  const match = src.match(/PROJECT_SLUGS\s*=\s*\[([^\]]*)\]/);
  if (!match) throw new Error("PROJECT_SLUGS not found in server/utils/buildSystemPrompt.ts");
  return [...match[1]!.matchAll(/["']([^"']+)["']/g)].map((m) => m[1]!);
}

/**
 * Checks a list of problems against the known, tracked gaps.
 * Fails on any new problem, and on any known gap that has been fixed
 * (so the list is cleaned up and the check becomes strict again).
 */
export function expectOnlyKnown(problems: string[], known: Record<string, string>) {
  const unexpected = problems.filter((p) => !(p in known));
  const fixed = Object.keys(known).filter((k) => !problems.includes(k));
  return { unexpected, fixed };
}
