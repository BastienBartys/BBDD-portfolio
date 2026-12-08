<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionFooter from '~/components/Section-Footer.vue';

gsap.registerPlugin(ScrollTrigger)

const contentSection = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  await nextTick()

  ctx = gsap.context(() => {
    const contentItems = contentSection.value?.querySelectorAll('.content-reveal')
    if (contentItems?.length && contentSection.value) {
      gsap.to(contentItems, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        delay: 0.5,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: contentSection.value,
          start: 'top 85%',
          once: true,
        },
      })
    }

  })

  ScrollTrigger.refresh()
})

onUnmounted(() => {
  ctx?.revert()
})

useSeoMeta({
  title: 'Holoffice Case Study · 2022–2025',
  description: 'Designing Human Remote Collaboration',
})
</script>

<template>
  <div class="relative flex flex-col w-full p-0 shadow-main bg-body">

    <div class="relative flex flex-col bg-bg"> 
      <SectionSeparator class="sticky top-0 z-10" />

      <main class="flex flex-col md:grid md:grid-cols-6 md:px-8 w-full">
        
        <!-- Infos and AI -->
        <CaseStudySidebar>
          <CaseStudyInfoPanel slug="holoffice" />
          <CaseStudyChat
              project="Holoffice"
              project-slug="holoffice"
              entry-animate
              :entry-delay="1"
              scroll-trigger
              />
        </CaseStudySidebar>

        <!-- Case Study Content -->
        <div ref="contentSection" class="col-span-4 box-parent flex flex-col w-full h-fit p-8 gap-4">
          <video class="content-reveal aspect-video w-full min-h-0 object-cover shadow-child" autoplay muted loop playsinline preload="metadata">
            <source src="/videos/holoffice.mp4" type="video/mp4" />
          </video>

          <!-- Write-up. English only for now: whether it moves to the locale files depends on #22. -->
          <div class="flex flex-col gap-8 pt-4">
            <section class="content-reveal flex flex-col gap-2">
              <p class="label-sm text-black/50">Overview</p>
              <h2>How to go from isolated collaboration to collective participation?</h2>
              <p class="body-md text-black/75">
                Holoffice was originally designed to recreate the feeling of working together remotely through shared digital spaces. While collaboration inside teams worked well, interaction across teams remained limited.
              </p>
            </section>

            <section class="content-reveal flex flex-col gap-2">
              <p class="label-sm text-black/50">Problem</p>
              <h2>Problem</h2>
              <p class="body-md text-black/75">
                The original VR direction was exciting but impractical for the target audience. Heavy headsets and frequent context switching between VR and desktop workflows created friction, limiting adoption. We needed to preserve the immersive vision while making the experience accessible enough for real daily use by distributed teams.
              </p>
            </section>

            <section class="content-reveal flex flex-col gap-2">
              <h2>Approach</h2>
              <p class="body-md text-black/75">
                We reframed the product around one principle: keep the "being together" feeling, remove the hardware burden.
              </p>
              <p class="body-md text-black/75">
                My workflow combined product design, UX/UI delivery, and visual communication, with decisions validated directly with the founder and translated quickly into the engineering backlog. The team also dogfooded Holoffice itself for coordination, using tickets and weekly sprints instead of traditional video-call-heavy rituals.
              </p>
            </section>

            <section class="content-reveal flex flex-col gap-2">
              <p class="label-sm text-black/50">Solution</p>
              <h2>Solution</h2>
              <p class="body-md text-black/75">
                The introduction of a new passive feature
              </p>
            </section>

            <section class="content-reveal flex flex-col gap-2">
              <p class="label-sm text-black/50">Outcome</p>
              <h2>Social behavior first</h2>
              <p class="body-md text-black/75">
                The silos merged into a single environment where colleagues from different teams could now feel that they are part of the same company and collaborate with ease.
              </p>
            </section>

            <section class="content-reveal flex flex-col gap-2">
              <p class="label-sm text-black/50">Reflection</p>
              <h2>Looking back</h2>
              <p class="body-md text-black/75">These 3 years working at Holoffice were very intense and full of learnings.</p>
              <p class="body-md font-medium text-black mt-2">
                Good product ≠ Sellable product
              </p>
              <p class="body-md text-black/75">
                The lack of sales channels and constant opposition between the founder's and investor's visions drove what could have been an amazing product into the ground.
              </p>
              <p class="body-md font-medium text-black mt-2">
                Measure, Document, Leverage
              </p>
              <p class="body-md text-black/75">
                My biggest mistake while working on this project has been to not measure and document my work enough.
              </p>
            </section>
          </div>
        </div>
      </main>
          
    <SectionSeparator class="sticky bottom-0 z-10" />
  </div>

  <SectionFooter/>
    
  </div>
</template>

<style scoped>
.content-reveal {
  opacity: 0;
  transform: translateY(20px);
}

@media (prefers-reduced-motion: reduce) {
  .content-reveal {
    opacity: 1;
    transform: none;
  }
}
</style>
