# AI portfolio

Personal portfolio site for **Bastien BARTYS** — freelance 360° visual and product designer. Built with **Nuxt 4**, **Vue 3**, and an AI assistant that answers in character using context about work and process.

## Principles

- **Personal**: Custom components and voice that reflect the designer behind the site.
- **Interactive**: Motion and UI that keep the experience lively, not static.
- **Human**: Chat is powered by an LLM (OpenRouter) with curated context so replies stay on-brand and useful.

## Stack


| Area             | Choice                                                                                             |
| ---------------- | -------------------------------------------------------------------------------------------------- |
| Framework        | [Nuxt 4](https://nuxt.com/) (SSR, file-based routing, Nitro server)                                |
| UI               | [Nuxt UI](https://ui.nuxt.com/), [Tailwind CSS v4](https://tailwindcss.com/) (`@tailwindcss/vite`) |
| Content in pages | [Nuxt MDC](https://content.nuxt.com/docs/usage/mdc) for Markdown components where needed           |
| i18n             | [@nuxtjs/i18n](https://i18n.nuxtjs.org/) — English (default) and French; `prefix_except_default`   |
| AI               | [Vercel AI SDK](https://sdk.vercel.ai/) + [@openrouter/ai-sdk-provider](https://openrouter.ai/)    |
| Utilities        | [VueUse](https://vueuse.org/), [Zod](https://zod.dev/)                                             |


Server-side config expects `NUXT_OPENROUTER_API_KEY` (see `.env.example`).

## Architecture

### Frontend (`app/`)

- `**pages/`** — Routes: main landing (`index.vue`), Holoffice case page (`holoffice.vue`), reusable case study layout (`case-study-template.vue`).
- `**components/**` — Sections (header, hero, projects, about, testimonials, etc.).
- `**composables/**` — Shared Vue logic.
- `**assets/**` — Static assets; global styles live in `**styles/main.css**` (wired in `nuxt.config.ts`).

### Backend (`server/`)

- `**api/chat/**` — Streaming chat endpoint for the portfolio assistant.
- `**api/holoffice/**` — Auth and session checks for the Holoffice demo flow.
- `**assets/prompts/**` — Markdown context for the AI assistant (`system.md`, `personal.md`, `general.md`, `projects/*.md`). Bundled as Nitro server assets; assembled by `utils/buildSystemPrompt.ts`. Case study pages pass a `projectSlug` for scoped context.

`runtimeConfig` in `nuxt.config.ts` keeps secrets on the server (OpenRouter key).

## Case studies access

The `case-studies`pages are protected by a lightweight server-side password gate:

- `POST /api/project/auth` validates the submitted password and sets a `project_auth` cookie.
- `GET /api/project/check` is used by the page on load to decide whether to show the password modal or content.

Cookie behavior:

- Name: `project_auth`
- Flags: `httpOnly`, `sameSite=lax`, `path=/`
- Lifetime: 24 hours (`maxAge`)

## Getting started

### Prerequisites

- Node.js 18+
- [pnpm](https://pnpm.io/) (version pinned in `package.json` via `packageManager`)

### Install

```bash
pnpm install
```

### Environment

```bash
cp .env.example .env
```

Set `NUXT_OPENROUTER_API_KEY` for the chat feature. Without it, the chat answers "unavailable" (503).

The chat endpoints are rate-limited per visitor and have a site-wide daily budget sized for a $0.10/day OpenRouter spending limit (`server/utils/rateLimit.ts`). The counts live in the server's memory: on Vercel, each running instance counts separately and starts again from zero, so they're approximate. The daily spending limit on the OpenRouter key is the real ceiling: keep it set. When it's reached, visitors get the same "come back tomorrow" message (`server/utils/openrouterLimit.ts`).

### Develop

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The dev server hot-reloads on file changes.

### Production build

```bash
pnpm build
pnpm preview   # optional local preview of the production build
```

The site is deployed by Vercel, which builds it from GitHub.

## Project structure

```
BBDD-portfolio/
├── app/
│   ├── assets/
│   ├── components/
│   ├── composables/
│   ├── pages/           # index, holoffice, case-study-template, …
│   ├── styles/          # main.css
│   └── app.vue
├── i18n/
│   └── locales/         # en.yml, fr.yml
├── server/
│   ├── api/             # chat, holoffice
│   ├── assets/prompts/  # AI assistant context (system + per-project markdown)
│   └── utils/           # buildSystemPrompt
├── public/
├── nuxt.config.ts
└── package.json
```

## Learn more

- [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction)
- [Vue 3 guide](https://vuejs.org/guide/introduction.html)
- [Tailwind CSS](https://tailwindcss.com/docs)

