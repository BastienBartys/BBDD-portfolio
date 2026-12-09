<script setup lang="ts">
import { getProjectByPage } from '~/settings/projects'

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

// The title gets " · Bastien Bartys" from the titleTemplate in app/app.vue. Social cards
// use the project's own title, description and thumbnail (issue #23).
const { t } = useI18n()
const site = useSiteConfig()
const seoTitle = computed(() => t('case_study.seo_title', { company: project.value.company, date: project.value.date }))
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
  <div class="relative flex flex-col w-full p-0 shadow-main bg-body">

    <div class="relative flex flex-col bg-bg">
      <SectionSeparator class="sticky top-0 z-10" />

      <main class="flex flex-col md:grid md:grid-cols-6 md:px-8 w-full">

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
        <div ref="contentSection" class="col-span-4 box-parent flex flex-col w-full h-fit p-8 gap-4">
          <video
            v-if="project.caseStudyVideo"
            :key="project.caseStudyVideo"
            class="content-reveal aspect-video w-full min-h-0 object-cover shadow-child"
            autoplay muted loop playsinline preload="metadata"
          >
            <source :src="project.caseStudyVideo" type="video/mp4" />
          </video>

          <CaseStudyWriteupHoloffice v-if="hasWriteup" />

          <CaseStudyComingSoon v-if="!project.caseStudyVideo && !hasWriteup" class="content-reveal" />
        </div>
      </main>

      <SectionSeparator class="sticky bottom-0 z-10" />
    </div>

    <SectionFooter />

  </div>
</template>
