# Questions — content pass for the `design/gray-card` branch

This branch adds a near-white **"gray card"** section called **More Work** to the homepage, and gives four side projects (Nozaiko, Nippit, TASTd, Tree of Chess) first-pass entries so the portfolio and the AI clone know about all eight works.

Almost everything below is **filler / first-pass copy** based on what I could find in the project folders and the public site. Answer inline here (replace `[ ]` with `[x]` and write after `→`), or just tell me the answers in chat. I'll then replace the copy, generate the real thumbnails, and tighten the AI-clone prompts.

> Note: your Google Doc resume link asked for a login, so I couldn't read it. The site already serves `public/cv-en.pdf` and `public/CV-BARTYS-BASTIEN-fr.pdf` — tell me if those are still current or if you want to send the Doc content another way.

---

## 1. Design sign-off on the gray card

- [ ] Is the **near-white gray** right? Right now the card is a subtle vertical gradient: `#FCFCFB → #F5F5F3`, with a `#E6E6E3` hairline border and a soft lift on hover (see `.gray-card` in `app/styles/main.css`). The page grid behind it is `#F0F0F0`.
- [ ] Should the gray card be used **only** for More Work, or should the four Selected Work cards switch to it too?
- [ ] Is the section title **"More Work"** with the subtitle *"Side projects & experiments"* what you want? Other options: *"Playground"*, *"Experiments"*, *"Side Quests"*, *"Off the clock"*.
- [ ] The four side projects are **2 × 2 on desktop** and full-width on mobile, after the four Selected Work cards. Should one of them be a wide featured card instead?
- [ ] Should side-project cards link to a case study page (`/projects/nozaiko`, etc.) with "Case study coming soon", or should they link straight to a live app/demo (once one exists)?
- [ ] I generated four placeholder SVG thumbnails (one per side project, in each project's own palette). Are they acceptable as temporary covers, or do you want them in the site's green/gray house style instead?
- [ ] The four side projects are ordered Nozaiko → Nippit → TASTd → Tree of Chess. Is that the order you'd pick, or is another one the strongest?

---

## 2. Copy conflicts I found (please arbitrate)

These are facts that disagree between the live portfolio and the project folders. I left the existing portfolio copy untouched; tell me which is right.

- [ ] **Debby Drago dates.** The portfolio says `2022–Present`. The `Debby-Drago` repo's commits run from July 2026 to December 2026 (it looks like a rebuild of an older shop). Which dates should the card and case study show?
- [ ] **Debby Drago stack.** The portfolio lists `Shopify`; the repo is a Nuxt 4 + Supabase storefront with Stripe configured but checkout unbuilt. Is the real store still on Shopify/Etsy, or is the Nuxt site the new shop?
- [ ] **Debby Drago status.** The repo's live site is described as password-gated ("coming soon"), while the portfolio says `2022–Present`. Should we say "coming soon" or "live"? What is the public shop URL (Etsy? debby-drago.com?).
- [ ] **Sève audience.** The portfolio prompt says "fashion stylists"; an internal summary adds "editors". Which word should we use consistently?
- [ ] **ARMoni company vs. product.** ARMoni is described as a decision-making platform for emergency dispatch operators. Is ARMoni the company name, the product name, or both?
- [ ] **Debby Drago / Nippit / TASTd / Tree of Chess** — are these personal projects or client work? The AI prompts currently call all four "solo personal projects"; confirm that's how you want them framed publicly.
- [ ] **Build-year labels.** The side projects all use `2026` on the cards. Do you want exact ranges (e.g. `Jun 2026`, `Nov–Dec 2026`) or is the year enough?

---

## 3. Per-project questions

### ARMoni (existing case study)
**What I know:** decision-making platform for emergency dispatch operators, 2024–2025. You were one of three co-founders, CPO. Vision, strategy, product foundations, product engineering, business management, UX/UI. Tools: Figma, Excel, Cursor. No screens or metrics in the repo/public site.

- [ ] Do you have 2–3 screenshots or a short screen recording for the case study? (Right now the page shows "Case study coming soon" — there's only a thumbnail.)
- [ ] What was the outcome? Pilot, customers, funding, team size, launch status?
- [ ] What exactly did you design yourself vs. direct? (e.g. "set the design system", "built the first prototype in Cursor")
- [ ] Any numbers you're allowed to share — dispatch time, users, calls handled, etc.?
- [ ] Who else was on the team, and can we name them or only roles?
- [ ] Is there a live site or press link to point to?

### Sève (existing case study)
**What I know:** SaaS for fashion stylists, 2021–2023. You were a freelance product design consultant with two co-founders; you were the only designer. Reviewed existing flows, built new UX paths: journeys, wireframes, interactive prototypes in Figma. Product built on Bubble.io. A 7.4s video exists. Full case study is unwritten.

- [ ] Can we publish the founders' names, or only "two co-founders"?
- [ ] Did the product launch? Is there a live site or a logo we can show?
- [ ] What concrete outcomes or numbers can we cite (flows shipped, test users, time saved)?
- [ ] Was implementation on Bubble.io yours or the founders'?
- [ ] Do you want the Sève write-up to be a full case study like Holoffice? If yes, can you send 3–5 key screens and a paragraph on the hardest design problem?

### Holoffice (existing case study — the most complete)
**What I know:** desktop virtual office for remote teams, 2021–2024. One CEO, three engineers, you as sole designer. All visual/user-facing work: branding, UI, UX, pitch decks, social, 3D. Pivoted from VR to desktop. Tools: Jira, Figma, WordPress, After Effects, Blender. Has a 13.8s video and a full write-up.

- [ ] What was the name of the "new passive feature" the write-up mentions? It currently reads like a placeholder.
- [ ] Any metrics or milestones we can add (teams onboarded, sessions, funding, launch date)?
- [ ] Is the company still operating, or should the case study mention that it ended? (The AI clone already says it ended because distribution was weak — confirm that's public-safe.)
- [ ] Can we name the CEO / engineers, or keep roles only?
- [ ] Is the 13.8s video the final cut, or do you have a longer product demo?

### Debby Drago (existing case study)
**What I know:** handmade polymer-clay dragons, jewelry, collectibles made to order in Piacenza, Italy. Current shop on Etsy; `debby-drago.com` is a Nuxt 4 + Supabase rebuild with a password gate, Stripe configured but no checkout yet. Brand palette: purple `#440066`, lavender `#E9E1EC`, bg `#F4F2F5`.

- [ ] Confirm the dates and stack (see section 2).
- [ ] Is Debby's real name/brand public? Can we link to the Etsy shop or the live site?
- [ ] Do you have permission to use her logo, product photos, and a quote or two?
- [ ] Is the Nuxt site a redesign that will replace the old store? What's the launch plan?
- [ ] Is the "coming soon" password gate intentional for the portfolio link?
- [ ] What were the concrete outcomes (orders, revenue, hours saved, products listed)?

### Nozaiko (new — first pass)
**What I know:** multi-user inventory web app; Next.js 16 / React 19 / TypeScript / Tailwind v4 / Supabase; email + Google auth, orgs and invites, item CRUD, quantities, low-stock dashboard, swipe actions, item photos, PWA. Dates in repo: early–mid June 2026. Private repo, no live URL, no screenshots, no design docs.

- [ ] What is the real one-line pitch? (Mine: *"Nozaiko is a small inventory workspace for teams…"*)
- [ ] Who is it for — small shops, warehouses, internal teams, yourself? Is there a real user yet?
- [ ] What is the origin story — why did you build it? Is it for a client, a family business, or pure practice?
- [ ] Do you want it public on the portfolio? It's a private repo and there's no demo or screenshots yet.
- [ ] Can you add 3–4 real screenshots (mobile + desktop) or a screen recording? I can only draw placeholder art right now.
- [ ] Is there a live URL, or a video walkthrough?
- [ ] Your role label on the card is "Product designer · Developer". Is "designer and developer" accurate, or was it mostly engineering?
- [ ] What's the roadmap — invoice scanning, notifications, spend insights? Want any of that mentioned?
- [ ] What was the hardest design problem? (e.g. org roles, mobile swipe, low-stock states)
- [ ] Does it have a name story (Nozaiko = ?) you want told?

### Nippit (new — first pass)
**What I know:** single-user Windows desktop music library; downloads via yt-dlp, waveform trim, AI-assisted tags, BPM detection, tempo-ordered playlists, .m3u8 export; static HTML/CSS/ES modules packaged as a Claude desktop artifact. Dates: 27 Nov–18 Dec 2026. No screenshots, no tests, requires Claude desktop to install.

- [ ] Confirm the one-line pitch and the name (Nippit = ?).
- [ ] Is it okay to say it depends on the Claude desktop app and yt-dlp/FFmpeg? Are there legal/ToS concerns about advertising YouTube downloading that you'd rather avoid on the public site?
- [ ] Do you have screenshots or a short demo GIF of the waveform trimmer and the tag AI review? That's the most visual part.
- [ ] Is this a personal tool only, or would you like it presented as a product that could be released?
- [ ] What are the best 3 features to show? (I'd pick: bulk download, waveform trim, tempo playlists.)
- [ ] Did you design the "studio tape log" look from scratch? Want that story in the case study?
- [ ] Any user other than you?

### TASTd (new — first pass)
**What I know:** city-exploration app; stamp/save places, personal map, themed collections, geo-alerts, city stats, public profile and a "Cercle" social layer. iOS SwiftUI + Android Flutter, shared Supabase backend, Mapbox/Google Places, 5 languages. Dates: Mar–Jun 2026. Pre-release; no store links or screenshots in the repo.

- [ ] Confirm the name styling: **TASTd** or **Tastd** or **tastd**?
- [ ] What's the one-line pitch in your words?
- [ ] Is it on TestFlight or a Play internal track? Can we link to it?
- [ ] Do you have screenshots? The iOS UI is dark map-first; the Android UI is cream/lime. Should the case study show both, or only one?
- [ ] What is the story behind the app — travel, local discovery, a personal frustration?
- [ ] Is the "Cercle" social layer live, or roadmap?
- [ ] Any users / beta feedback yet?
- [ ] Your role: solo designer and developer on both platforms, correct?
- [ ] Any privacy/data considerations about showing maps or user locations?

### Tree of Chess (new — first pass)
**What I know:** chess opening-analysis prototype; PGN collections rendered as an interactive 3D tree (Three.js); node stats, filters (depth, min games, ECO), transpositions, rating-band results, drag-drop upload. Nuxt 4, Pinia, chess.js, Postgres adapter, CI. Dates: Apr–May 2026, plus Dec 2026 backlog work. Not published; docs list 19 known defects.

- [ ] Confirm the one-line pitch and the name — "Tree of Chess" or "TreeOfChess"?
- [ ] Is there a live demo or a video? The 3D graph is the whole hook — a screen recording would sell it.
- [ ] Do you want the known bugs acknowledged on the site (e.g. "prototype — parser and ECO filter are incomplete") or keep that out of the portfolio?
- [ ] What was the design insight? Why a 3D tree instead of a normal move list?
- [ ] Who is it for — club players, coaches, opening nerds like you?
- [ ] Are the sample PGNs from your own games? Any privacy issue?
- [ ] What's next for it — board view, move list, persisting uploads, deployment?

---

## 4. Assets checklist

- [ ] Real thumbnails (16:9) for Nozaiko, Nippit, TASTd, Tree of Chess — or approve the generated SVGs as final.
- [ ] Screenshots / short videos for ARMoni (currently only a thumbnail).
- [ ] 3–5 screenshots for Sève (currently only the video).
- [ ] Confirm the Holoffice and Sève videos are final cuts.
- [ ] Debby Drago product photography and logo usage permission.
- [ ] A current profile photo (`public/images/profile_pic.png` is currently used in the hero).
- [ ] Current CV PDFs (`public/cv-en.pdf`, `public/CV-BARTYS-BASTIEN-fr.pdf`).

---

## 5. AI clone (the chat)

The clone now has context for all eight projects (`server/assets/prompts/projects/*.md`) and the summary list in `server/utils/buildSystemPrompt.ts`.

- [ ] Should the clone talk about the four personal side projects on the homepage chat too, or only on their pages?
- [ ] What should it never say? (e.g. no invented metrics, no client names, no pricing, no availability dates unless you give them)
- [ ] Should it answer questions about your availability / rates / contact? Right now it invites people to e-mail you.
- [ ] Should it be able to say "this is a prototype / not released yet" for Nozaiko, Nippit, TASTd, Tree of Chess? (I wrote it that way.)
- [ ] Any topics to refuse or redirect (e.g. "was Holoffice a failure?" — currently it answers honestly; keep or soften)?
- [ ] Should the clone mention your resume/education (HEC Paris, e-artsup) and where can it point people?

---

## 6. Small technical things

- [ ] The homepage JSON-LD still has `sameAs` only for LinkedIn. Want to add GitHub, Dribbble, Behance, X?
- [ ] The four side projects have no public case-study write-up yet, so their pages render the existing "Case study coming soon" placeholder. Is that okay for now?
- [ ] Should `More Work` have `id="more-work"` added to the header nav? (Currently the header only links to `#work`.)
- [ ] Should the generated placeholder SVGs be replaced before this branch is merged, or is it okay to merge the layout now and swap art later?
- [ ] I couldn't run `pnpm` in this environment (the shim is broken); I used the local Nuxt/Vitest/ESLint entry points. Is that an environment issue you already know about?

---

## 7. White-card redesign: new UI strings and a known limitation (QA pass, 2026-12-18)

New interface text introduced by the redesign. Please confirm the wording, or give replacements:

- [ ] Chat card: "Ask my clone" (title, also the button on "coming soon" pages), "Answers about <project> and my work" (subtitle), "Typing…", "Try asking" (label above the starter questions), "Done" (closes the mobile full-screen chat; screen readers hear "Done, close the chat").
- [ ] Case study header: "All work" (back pill), "Case study / <project>" (breadcrumb), "Case study" eyebrow and "Close ×" on the info panel.
- [ ] Bottom navigation: "Back to — All work" and "Next case study — <project>".
- [ ] "Coming soon" card: "In progress" stamp, "Case study coming soon", "The full write-up is on its way. In the meantime, ask my clone about this project."
- [ ] Homepage: "Skip to content" (keyboard-only link), "Four case studies. Each page has an AI clone of me you can ask about the work.", "Local time", "Read case study", "Preview case study".

Known layout limitation:

- [ ] On desktop, Holoffice's info panel scrolls away with the page while only the chat card stays pinned (sticky). On long write-ups the project facts are out of view after the first screen. Keep as is, or should the whole left column (info panel + chat) stick?
