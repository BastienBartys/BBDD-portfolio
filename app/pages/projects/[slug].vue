<script setup lang="ts">
import { getProjectByPage, projects } from '~/settings/projects'

// /projects/<page>, where <page> is the end of the project's ctaLink in app/settings/projects.ts.
// Any other URL is a 404.
definePageMeta({
  key: (route) => route.fullPath,
  validate: (route) => typeof route.params.slug === 'string' && Boolean(getProjectByPage(route.params.slug)),
})

const route = useRoute()
const project = computed(() => getProjectByPage(String(route.params.slug))!)

const contentSection = ref<HTMLElement | null>(null)
useRevealOnScroll(contentSection)

const hasWriteup = computed(() => project.value.slug === 'holoffice')
const isComingSoon = computed(() => !project.value.caseStudyVideo && !hasWriteup.value)

// "Next case study" follows the homepage order and wraps around.
const caseStudies = [...projects]
  .filter((p) => p.ctaLink?.startsWith('/projects/'))
  .sort((a, b) => a.homeOrder - b.homeOrder)
const nextProject = computed(() => {
  const index = caseStudies.findIndex((p) => p.slug === project.value.slug)
  return caseStudies[(index + 1) % caseStudies.length]
})

// The title gets " · Bastien Bartys" from the titleTemplate in app/app.vue. Social cards
// use the project's own title, description and thumbnail (issue #23).
const site = useSiteConfig()
const seoTitle = computed(() => `${project.value.company} Case Study · ${project.value.date}`)
const seoImage = computed(() => new URL(project.value.imageSrc, site.url).href)

useSeoMeta({
  title: seoTitle,
  description: () => project.value.title,
  ogTitle: () => `${seoTitle.value} · Bastien Bartys`,
  ogDescription: () => project.value.title,
  ogImage: seoImage,
  twitterTitle: () => `${seoTitle.value} · Bastien Bartys`,
  twitterDescription: () => project.value.title,
  twitterImage: seoImage,
})
</script>

<template>
  <div class="cs-page relative flex flex-col w-full p-0 bg-body">

    <div class="cs-canvas relative flex flex-col">
      <SectionSeparator class="sticky top-0 z-20" />

      <!-- Breadcrumb bar -->
      <nav
        aria-label="Case study"
        class="cs-topbar mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-4 pt-6 sm:px-6 lg:px-10"
      >
        <NuxtLink to="/#work" class="cs-back group">
          <span aria-hidden="true" class="transition-transform duration-300 group-hover:-translate-x-0.5">←</span>
          <span>All work</span>
        </NuxtLink>
        <p class="cs-eyebrow hidden truncate sm:block">
          Case study <span aria-hidden="true" class="px-1 text-black/25">/</span>
          <span class="text-black/75">{{ project.company }}</span>
        </p>
        <p class="cs-eyebrow tabular-nums">{{ project.date }}</p>
      </nav>

      <main
        id="main"
        class="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-4 px-3 pt-4 pb-10 sm:gap-6 sm:px-6 md:grid-cols-[minmax(300px,5fr)_7fr] lg:grid-cols-[minmax(340px,4fr)_8fr] lg:gap-8 lg:px-10"
      >

        <!-- Infos and AI -->
        <CaseStudySidebar>
          <CaseStudyInfoPanel :slug="project.slug" />
          <CaseStudyChat
            :project="project.company"
            :project-slug="project.slug"
            entry-animate
            :entry-delay="1"
            scroll-trigger
          />
        </CaseStudySidebar>

        <!-- Case Study Content -->
        <article
          ref="contentSection"
          :aria-label="`${project.company} case study`"
          class="flex min-w-0 flex-col gap-4 sm:gap-6 lg:gap-8"
        >
          <figure v-if="project.caseStudyVideo" class="content-reveal cs-card cs-media">
            <div class="cs-media-frame">
              <video
                :key="project.caseStudyVideo"
                class="aspect-video w-full min-h-0 object-cover"
                autoplay muted loop playsinline preload="metadata"
              >
                <source :src="project.caseStudyVideo" type="video/mp4" />
              </video>
            </div>
            <figcaption class="flex items-center justify-between gap-4 px-2 pt-3 pb-1">
              <span class="cs-eyebrow">{{ project.company }} <span aria-hidden="true" class="px-1 text-black/25">·</span> {{ project.scopes }}</span>
              <span class="cs-eyebrow hidden tabular-nums sm:inline">{{ project.date }}</span>
            </figcaption>
          </figure>

          <CaseStudyWriteupHoloffice v-if="hasWriteup" />

          <CaseStudyComingSoon
            v-if="isComingSoon"
            class="content-reveal"
            :company="project.company"
            :image-src="project.imageSrc"
            :image-alt="project.imageAlt"
          />

          <!-- Next / back navigation -->
          <nav aria-label="More case studies" class="content-reveal grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            <NuxtLink to="/#work" class="cs-card cs-navcard group">
              <span class="cs-eyebrow">Back to</span>
              <span class="cs-navcard-title">
                <span aria-hidden="true" class="inline-block transition-transform duration-300 group-hover:-translate-x-1">←</span>
                All work
              </span>
            </NuxtLink>
            <NuxtLink
              v-if="nextProject && nextProject.slug !== project.slug"
              :to="nextProject.ctaLink!"
              class="cs-card cs-navcard group sm:items-end sm:text-right"
            >
              <span class="cs-eyebrow">Next case study</span>
              <span class="cs-navcard-title">
                {{ nextProject.company }}
                <span aria-hidden="true" class="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </NuxtLink>
          </nav>
        </article>
      </main>

      <SectionSeparator class="sticky bottom-0 z-20" />
    </div>

    <SectionFooter />

  </div>
</template>

<style>
/*
 * White card system for the case study page. Not scoped: the CaseStudy-* components
 * (only used on this page) share these tokens and surfaces. Everything is prefixed `cs-`
 * so it never collides with app/styles/main.css. In the components layer so Tailwind
 * utilities (md:sticky, padding, ...) still win over these defaults.
 *
 * The first @layer a page meets fixes the layers' order. In dev this file can load
 * before main.css: restate Tailwind's order here, or `components` would rank below
 * `base` and the reset would wipe .btn and .chip padding site-wide.
 */
@layer theme, base, components, utilities;

@layer components {
  .cs-page {
    font-family: "Instrument Sans", sans-serif;
    color: var(--cs-ink);
    /* The site tokens (main.css @theme), so the case study page matches the homepage. */
    --cs-canvas: var(--color-canvas);
    --cs-paper: var(--color-paper);
    --cs-paper-2: var(--color-paper-2);
    --cs-line: var(--color-hairline);
    --cs-line-strong: var(--color-hairline-strong);
    --cs-ink: var(--color-ink);
    --cs-ink-2: rgba(0, 0, 0, 0.72);
    /* 0.6 black on the paper stays above 4.5:1 for small secondary text. */
    --cs-ink-3: rgba(0, 0, 0, 0.6);
    --cs-green: var(--color-accent);
    --cs-green-soft: var(--color-accent-soft);
    --cs-radius: 6px;
    --cs-shadow:
      0 0 0 0.5px var(--cs-line),
      0 1px 1px rgba(20, 20, 10, 0.03),
      0 6px 14px -8px rgba(20, 20, 10, 0.10),
      0 22px 40px -28px rgba(20, 20, 10, 0.18);
  }

  .cs-canvas {
    background:
      radial-gradient(ellipse 90% 50% at 50% 0%, #FAF9F6 0%, rgba(250, 249, 246, 0) 70%),
      var(--cs-canvas);
  }

  .cs-card {
    position: relative;
    background: linear-gradient(180deg, var(--cs-paper) 0%, var(--cs-paper-2) 100%);
    border-radius: var(--cs-radius);
    box-shadow: var(--cs-shadow);
    /* Hairline on top of the shadow: crisp at any zoom. */
    outline: 0.5px solid var(--cs-line);
    outline-offset: -0.5px;
  }

  .cs-eyebrow {
    font-family: "Instrument Sans", sans-serif;
    font-size: 12px;
    line-height: 16px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--cs-ink-3);
  }

  .cs-page :is(a, button):focus-visible,
  .cs-page :is(a, button).cs-card:focus-visible {
    outline: 2px solid var(--cs-green);
    outline-offset: 2px;
  }

  /* Breadcrumb */
  .cs-back {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 32px;
    padding: 0 12px;
    border-radius: 999px;
    font-size: 13px;
    line-height: 16px;
    color: var(--cs-ink-2);
    background: var(--cs-paper);
    box-shadow: 0 0 0 0.5px var(--cs-line-strong), 0 2px 6px -4px rgba(0, 0, 0, 0.2);
  }

  .cs-back:hover {
    color: var(--cs-ink);
  }

  .cs-topbar {
    animation: cs-fade-down 0.6s ease-out both;
  }

  /* Media */
  .cs-media {
    margin: 0;
    padding: 8px;
  }

  .cs-media-frame {
    overflow: hidden;
    border-radius: 3px;
    background: #EDECE7;
    box-shadow: 0 0 0 0.5px var(--cs-line);
  }

  .cs-media-frame video {
    display: block;
  }

  @media (min-width: 640px) {
    .cs-media {
      padding: 12px;
    }
  }

  /* Prev / next */
  .cs-navcard {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 20px 24px;
    transition: transform 0.35s ease, box-shadow 0.35s ease;
  }

  .cs-navcard:hover {
    transform: translateY(-2px);
    box-shadow:
      0 0 0 0.5px var(--cs-line-strong),
      0 10px 24px -14px rgba(20, 20, 10, 0.22),
      0 28px 48px -30px rgba(20, 20, 10, 0.22);
  }

  .cs-navcard-title {
    font-family: "Instrument Serif", serif;
    font-size: 25px;
    line-height: 32px;
    color: var(--cs-ink);
  }

  @keyframes cs-fade-down {
    from {
      opacity: 0;
      transform: translateY(-6px);
    }

    to {
      opacity: 1;
      transform: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cs-topbar {
      animation: none;
    }

    .cs-navcard {
      transition: none;
    }

    .cs-navcard:hover {
      transform: none;
    }
  }
}
</style>
