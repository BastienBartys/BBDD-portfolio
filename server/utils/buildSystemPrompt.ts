export const PROJECT_SLUGS = ["holoffice", "seve", "debby-drago", "armoni"] as const;
export type ProjectSlug = (typeof PROJECT_SLUGS)[number];

const PROJECT_SUMMARIES: Record<ProjectSlug, string> = {
  holoffice:
    "Holoffice — Remote virtual office product (2021–24). Pivoted from VR to desktop; Bastien handled all user-facing design.",
  seve:
    "Sève — Digital workspace for fashion stylists and editors (2021–23). Iterative Figma prototyping to reduce admin overhead.",
  "debby-drago":
    "Debby Drago — Personal project (2025–now). Online shop built from scratch: branding, product listings, order management.",
  armoni:
    "ARMoni — Decision-making platform for emergency dispatch operators (2024–25). Bastien was co-founder and CPO: vision, strategy, and product foundations.",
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

async function buildProjectSection(projectSlug?: string): Promise<string> {
  if (isProjectSlug(projectSlug)) {
    const [active, others] = await Promise.all([
      loadProject(projectSlug),
      Promise.resolve(formatOtherProjects(projectSlug)),
    ]);
    return [
      `CURRENT PROJECT (${projectSlug})`,
      active,
      "---",
      others,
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
