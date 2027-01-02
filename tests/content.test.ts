import { describe, expect, it } from 'vitest'
import { chatSuggestions } from '../app/settings/copy'
import { getProjectByPage, projects } from '../app/settings/projects'
import { exists, expectOnlyKnown, listFiles, promptSlugs } from './helpers'

// Known gaps tracked in GitHub issues. When you fix one, remove it here:
// the test fails until you do, so this list never goes stale.
const KNOWN_MISSING_PROMPTS: Record<string, string> = {}

const slugs = promptSlugs()
const PROMPTS = 'server/assets/prompts'

describe('AI prompts', () => {
  it('has the shared base prompts', () => {
    for (const name of ['system', 'personal', 'general']) {
      expect(exists(`${PROMPTS}/${name}.md`), `${PROMPTS}/${name}.md`).toBe(true)
    }
  })

  it('has a prompt file for every slug in PROJECT_SLUGS', () => {
    const missing = slugs.filter(slug => !exists(`${PROMPTS}/projects/${slug}.md`))
    const { unexpected, fixed } = expectOnlyKnown(missing, KNOWN_MISSING_PROMPTS)
    expect(unexpected, 'PROJECT_SLUGS entries without a prompt file').toEqual([])
    expect(fixed, 'fixed: remove these from KNOWN_MISSING_PROMPTS').toEqual([])
  })

  it("has no prompt file the chat can't reach", () => {
    const orphans = listFiles(`${PROMPTS}/projects`, /\.md$/)
      .map(file => file.split('/').pop()!.replace(/\.md$/, ''))
      .filter(slug => !slugs.includes(slug))
    expect(orphans, 'prompt files not listed in PROJECT_SLUGS').toEqual([])
  })
})

describe('projects (app/settings/projects.ts)', () => {
  it('has unique slugs', () => {
    const all = projects.map(p => p.slug)
    expect(all.filter((slug, i) => all.indexOf(slug) !== i)).toEqual([])
  })

  it('has a unique homeOrder for each project', () => {
    const all = projects.map(p => p.homeOrder)
    expect(all.filter((order, i) => all.indexOf(order) !== i)).toEqual([])
  })

  it.each(projects.map(p => [p.slug, p] as const))('%s is known to the AI chat', (slug) => {
    expect(slugs).toContain(slug)
  })

  it.each(projects.map(p => [p.slug, p] as const))('%s links to pages that exist', (_slug, project) => {
    for (const link of [project.ctaLink, project.previewCaseStudyLink]) {
      if (!link?.startsWith('/')) continue
      const path = link.split(/[?#]/)[0]!.replace(/\/$/, '')
      const caseStudy = /^\/projects\/([^/]+)$/.exec(path)
      if (caseStudy) {
        // Served by app/pages/projects/[slug].vue, which 404s unless a project claims the page.
        expect(getProjectByPage(caseStudy[1]!), `${link}: no project has ctaLink "${path}"`).toBeDefined()
        continue
      }
      const candidates = [`app/pages${path}.vue`, `app/pages${path}/index.vue`]
      expect(candidates.some(exists), `${link} → ${candidates.join(' or ')}`).toBe(true)
    }
  })

  it.each(projects.map(p => [p.slug, p] as const))('%s has its image', (_slug, project) => {
    expect(exists(`public${project.imageSrc}`), `public${project.imageSrc}`).toBe(true)
  })

  // The cards render the description as one flowing paragraph (Item-ProjectIntro.vue).
  it.each(projects.map(p => [p.slug, p] as const))('%s has a description without hard line breaks', (_slug, project) => {
    expect(project.description).not.toMatch(/\n/)
    expect(project.description.trim()).not.toBe('')
  })

  it.each(projects.map(p => [p.slug] as const))('%s has starter chat suggestions', (slug) => {
    const items = chatSuggestions[slug] ?? []
    expect(items.length, `chatSuggestions["${slug}"] in app/settings/copy.ts`).toBeGreaterThan(0)
    expect(items.filter(item => !item.trim()), `empty suggestion for ${slug}`).toEqual([])
  })

  it("has no chat suggestions for a project that doesn't exist", () => {
    const known = projects.map(p => p.slug)
    expect(Object.keys(chatSuggestions).filter(slug => !known.includes(slug))).toEqual([])
  })
})

describe('case study pages (app/pages/projects)', () => {
  it('are all rendered by [slug].vue', () => {
    expect(listFiles('app/pages/projects', /\.vue$/)).toEqual(['app/pages/projects/[slug].vue'])
  })

  it.each(projects.map(p => [p.slug, p] as const))('%s: its case study URL leads back to it', (_slug, project) => {
    const page = /^\/projects\/([^/]+)$/.exec(project.ctaLink ?? '')?.[1]
    if (!page) return
    expect(getProjectByPage(page)?.slug).toBe(project.slug)
  })
})
