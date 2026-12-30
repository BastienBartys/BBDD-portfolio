# Working on this repo

Bastien Bartys's portfolio: a Nuxt 4 site with case studies and an AI "clone" chat (OpenRouter) that answers questions about his work. The code is maintained by AI agents, so the checks below are the safety net. Keep them green.

## Commands

Use pnpm (the version is pinned in `package.json` → `packageManager`). Node 24, the same as CI.

| Command | What it does |
|---|---|
| `pnpm install` | Install dependencies (also runs `nuxt prepare`) |
| `pnpm dev` | Dev server on http://localhost:3000 |
| `pnpm lint` / `pnpm lint:fix` | ESLint, which is also the formatter (config: `eslint.config.mjs` and `eslint` in `nuxt.config.ts`). `pnpm lint:fix` formats your changes; `pnpm lint` fails on unformatted code |
| `pnpm typecheck` | `nuxt typecheck` (vue-tsc) |
| `pnpm test` | Vitest, tests in `tests/` |
| `pnpm build` | Production build into `.output/` |
| `pnpm test:e2e` | Playwright browser smoke tests in `e2e/`, against the last `pnpm build`. First time: `pnpm exec playwright install chromium` |
| `pnpm check` | lint + typecheck + test. **Run it before every commit.** |

The chat needs `NUXT_OPENROUTER_API_KEY` in `.env` (see `.env.example`). Everything else works without it. The chat endpoints cost money on every call: read their body only through `readGuardedChatBody` (`server/utils/chatGuard.ts`), which validates requests and applies the rate limits and the daily budget (issue #9). The limits in `server/utils/rateLimit.ts` are sized for a $0.10/day OpenRouter spending limit: change both together.

## Layout

- `app/pages/`: routes. `index.vue` is the homepage. `projects/[slug].vue` renders every case study from `app/settings/projects.ts` (the URL is the end of the project's `ctaLink`). Holoffice's write-up is `CaseStudy-WriteupHoloffice.vue`.
- `app/components/`: `Section-*` are homepage sections, `Item-*` are smaller pieces, `CaseStudy-*` are case study parts and the chat. Nuxt auto-imports them by name (`Section-Hero.vue` → `<SectionHero>`).
- `app/composables/`: `useChat` and `useChatSuggestions` drive the chat UI.
- `app/settings/`: site content as TypeScript data: `projects.ts` (project cards and case study side panel), `testimonials.ts`, `books.ts`, and `copy.ts` (chat copy used in several places, and each project's starter chat questions).
- The site is English only (issue #22): there is no i18n module. Old `/fr/...` URLs redirect to the English page (`routeRules` in `nuxt.config.ts`). The AI clone still answers in the visitor's language.
- `server/api/chat/`: chat endpoint (streams from OpenRouter) and follow-up suggestions.
- `server/assets/prompts/`: the AI clone's knowledge. `system.md`, `personal.md` and `general.md` are always sent. `projects/<slug>.md` is added on that project's page. `server/utils/buildSystemPrompt.ts` assembles them and holds `PROJECT_SLUGS`.
- `public/`: images, videos, CVs, icons.
- Styling: Tailwind CSS v4 and Nuxt UI (`app/styles/main.css`). Animation: GSAP with ScrollTrigger.

## Content lives in several places

A fact about a project (dates, role, title) can appear in `app/settings/projects.ts`, the Holoffice write-up, the About section, `server/assets/prompts/`, the summaries in `buildSystemPrompt.ts`, and the chat suggestions in `app/settings/copy.ts`. **When you change one, search for the others and keep them in sync.** Issue #28 tracks moving to a single source.

Adding a project means: an entry in `projects.ts` (with a `ctaLink` of `/projects/<page>`), a slug in `PROJECT_SLUGS` and its summary, `server/assets/prompts/projects/<slug>.md`, and its starter questions in `chatSuggestions` in `app/settings/copy.ts`. `tests/content.test.ts` checks these line up.

## Workflow

- Work on a branch per GitHub issue and open a pull request that says `Closes #<n>`. Don't push to `main` directly.
- CI (`.github/workflows/ci.yml`) runs install, lint, typecheck, test, build and the browser smoke tests on every pull request. It must pass.
- When you change what a visitor sees (layout, navigation, a page, the header, the chat UI), run `pnpm build && pnpm test:e2e` too, and add an `e2e/` test for a behaviour that only a browser shows. The e2e tests never call the chat API (`e2e/fixtures.ts` blocks it) and fail on any browser console error.
- Some tests keep a short list of **known gaps** (for example `KNOWN_MISSING_PROMPTS`), each linked to an open issue. When you fix a gap, remove its entry: the test fails until you do. Don't add entries to make a failing test pass. Fix the problem, or open an issue and link it.
- Add a test when you fix a bug that a test could have caught.
- User-visible text is English. Copy used once goes in its component; copy used in several places, or that is content rather than UI, goes in `app/settings/`.
- Never commit `.env` or API keys.
- Deployment: Vercel builds and hosts the site from GitHub. There is no other deploy setup.
