export const PROJECT_SLUGS = [
  "holoffice",
  "seve",
  "debby-drago",
  "armoni",
  "nozaiko",
  "nippit",
  "tastd",
  "tree-of-chess",
] as const;
export type ProjectSlug = (typeof PROJECT_SLUGS)[number];

/** Each project's name as the site shows it (`company` in app/settings/projects.ts). */
const PROJECT_NAMES: Record<ProjectSlug, string> = {
  holoffice: "Holoffice",
  seve: "Sève",
  "debby-drago": "Debby Drago",
  armoni: "ARMoni",
  nozaiko: "Nozaiko",
  nippit: "Nippit",
  tastd: "TASTd",
  "tree-of-chess": "Tree of Chess",
};

const PROJECT_SUMMARIES: Record<ProjectSlug, string> = {
  holoffice:
    "Holoffice — Remote virtual office product (2021–24). Pivoted from VR to desktop; Bastien handled all user-facing design.",
  seve:
    "Sève — Digital workspace for fashion stylists and editors (2021–23). Iterative Figma prototyping to reduce admin overhead.",
  "debby-drago":
    "Debby Drago — Personal project (2025–now). Online shop built from scratch: branding, product listings, order management.",
  armoni:
    "ARMoni — Decision-making platform for emergency dispatch operators (2024–25). Bastien was co-founder and CPO: vision, strategy, and product foundations.",
  nozaiko:
    "Nozaiko — Multi-user inventory web app (2025–2026). Solo design and build: items, stock levels, low-stock alerts and an activity trail.",
  nippit:
    "Nippit — Desktop music-library tool (2026). Solo project: YouTube downloads, waveform trimming, AI-assisted tags, BPM sorting and playlist export.",
  tastd:
    "TASTd — City-exploration app (2026). Solo project: stamp and collect places and build a personal map, on iOS (SwiftUI) and Android (Flutter) with one Supabase backend.",
  "tree-of-chess":
    "Tree of Chess — Chess opening-analysis prototype (2025). Solo project: PGN collections rendered as an interactive 3D move tree with per-node statistics.",
};

const storage = useStorage("assets:server");

let cachedBase: string | null = null;
const cachedProjects = new Map<ProjectSlug, string>();

function isProjectSlug(value: unknown): value is ProjectSlug {
  return typeof value === "string" && (PROJECT_SLUGS as readonly string[]).includes(value);
}

async function readPrompt(relativePath: string): Promise<string> {
  const content = await storage.getItem<string>(`prompts/${relativePath}`);
  if (!content) throw new Error(`Missing prompt: prompts/${relativePath}`);
  return content;
}

async function loadBase(): Promise<string> {
  if (cachedBase) return cachedBase;

  const [system, personal, general] = await Promise.all([
    readPrompt("system.md"),
    readPrompt("personal.md"),
    readPrompt("general.md"),
  ]);

  cachedBase = [system, "---", "PERSONAL BACKGROUND", personal, "---", "DESIGN PHILOSOPHY", general].join("\n\n");
  return cachedBase;
}

async function loadProject(slug: ProjectSlug): Promise<string> {
  const cached = cachedProjects.get(slug);
  if (cached) return cached;

  try {
    const content = await readPrompt(`projects/${slug}.md`);
    cachedProjects.set(slug, content);
    return content;
  } catch (error) {
    // A missing project file must not take the whole chat down (issue #8): answer from
    // the one-line summary instead. Not cached, so adding the file fixes it on the next request.
    console.error(`[chat] ${(error as Error).message}. Falling back to the project summary.`);
    return PROJECT_SUMMARIES[slug];
  }
}

/** The one-line summary of a project, for prompts that don't need its full context. */
export function projectSummary(projectSlug?: string): string | undefined {
  return isProjectSlug(projectSlug) ? PROJECT_SUMMARIES[projectSlug] : undefined;
}

function formatOtherProjects(activeSlug: ProjectSlug): string {
  const lines = PROJECT_SLUGS.filter((slug) => slug !== activeSlug).map(
    (slug) => `- ${PROJECT_SUMMARIES[slug]}`,
  );
  return ["OTHER PROJECTS (brief — use full context only if asked)", ...lines].join("\n");
}

/**
 * Tells the clone which case study page the visitor opened the chat on, so "this project"
 * or a question that names no project is answered about it instead of asking which one.
 */
function currentPageContext(slug: ProjectSlug): string {
  const name = PROJECT_NAMES[slug];
  return [
    "CURRENT PAGE",
    `The visitor is reading the ${name} case study on your portfolio and opened this chat from that page.`,
    `When they say "this project", "it", "here" or ask about a project without naming it, they mean ${name}: answer about ${name} directly, without asking which project they mean.`,
    "If they name another project, answer about that one.",
  ].join("\n");
}

async function buildProjectSection(projectSlug?: string): Promise<string> {
  if (isProjectSlug(projectSlug)) {
    const active = await loadProject(projectSlug);
    return [
      `CURRENT PROJECT: ${PROJECT_NAMES[projectSlug]} (the page the visitor is on)`,
      active,
      "---",
      formatOtherProjects(projectSlug),
      // Last, so it's the freshest instruction when the model reads the conversation.
      "---",
      currentPageContext(projectSlug),
    ].join("\n\n");
  }

  const allProjects = await Promise.all(
    PROJECT_SLUGS.map(async (slug) => {
      const content = await loadProject(slug);
      return [`## ${slug}`, content].join("\n\n");
    }),
  );

  return ["ALL PROJECTS", ...allProjects].join("\n\n---\n\n");
}

export async function buildSystemPrompt(projectSlug?: string): Promise<string> {
  const [base, projects] = await Promise.all([loadBase(), buildProjectSection(projectSlug)]);
  return [base, "---", projects].join("\n\n");
}
