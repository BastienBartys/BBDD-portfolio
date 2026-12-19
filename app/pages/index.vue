<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Person structured data for search results (issue #23). Add `jobTitle` once the
// positioning is settled (issue #16).
const site = useSiteConfig()
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Bastien Bartys',
      url: site.url,
      image: `${site.url}/images/profile_pic.png`,
      sameAs: ['https://www.linkedin.com/in/bb-dd', 'https://github.com/BastienBartys'],
    }),
  }],
})

// Scroll reveal: elements marked [data-reveal] rise in as they enter the viewport, in
// small staggered batches. Only elements still below the fold are hidden first, so the
// server-rendered page never flashes, and nothing runs for reduced-motion visitors.
const page = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !page.value) return
  gsap.registerPlugin(ScrollTrigger)

  ctx = gsap.context(() => {
    const below = gsap.utils
      .toArray<HTMLElement>('[data-reveal]')
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92)
    if (!below.length) return

    gsap.set(below, { opacity: 0, y: 28 })
    ScrollTrigger.batch(below, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.08,
          clearProps: 'transform',
        }),
    })
  }, page.value)
})

onUnmounted(() => {
  ctx?.revert()
  ctx = null
})
</script>

<template>
  <div ref="page" class="canvas relative min-h-full w-full overflow-x-clip">
    <a
      href="#main"
      class="btn btn-paper fixed left-3 top-3 z-50 -translate-y-24 focus-visible:translate-y-0"
    >Skip to content</a>

    <div class="home-shell mx-auto flex w-full max-w-[1280px] flex-col px-3 pb-3 sm:px-5 sm:pb-5 lg:px-8 lg:pb-8">
      <!-- The header comes before <main> (so the skip link skips the nav) but sits in
           the same grid cell, over the top strip the hero card keeps free for it. -->
      <div class="grid grid-cols-[minmax(0,1fr)]">
        <SectionHeader class="col-start-1 row-start-1" />

        <main id="main" class="col-start-1 row-start-1 flex flex-col gap-24 pt-(--main-pt) sm:gap-28 lg:gap-36">
          <SectionHero />
          <SectionProject />
          <SectionSideProjects />
          <SectionTestimonials />
          <SectionAbout />
        </main>
      </div>

      <SectionFooter class="mt-24 sm:mt-28 lg:mt-36" />
    </div>
  </div>
</template>
