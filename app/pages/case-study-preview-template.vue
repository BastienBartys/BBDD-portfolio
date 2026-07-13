<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionFooter from '~/components/Section-Footer.vue';

gsap.registerPlugin(ScrollTrigger)

const chatSuggestions = [
  'What does this project do?',
  'What problem did you solve?',
  'What was your role?',
]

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
  title: 'Project Name · Case Study Preview',
  description: 'Short project tagline or one-line summary goes here.',
})
</script>

<template>
  <!-- Full page -->
  <div class="relative flex flex-col w-full p-0 md:p-4 shadow-main">

    <SectionHeader/>

    <main class="flex flex-col md:grid md:grid-cols-8 w-full">
        <CaseStudyInfoPanel slug="template" />
        <!-- Content -->
        <div ref="contentSection" class="col-span-4 box-parent w-full">

        <div class="content-reveal box-parent bg-body p-4">
            <img src="/images/alt.jpg" alt="" class="aspect-video w-full min-h-0 object-cover shadow-child" />
            <!-- Summary -->
            <div id="details" class="grid grid-cols-2 auto-rows-min bg-bg p-4 gap-4 shadow-child">
              <div class="flex flex-col gap-1 h-fit">
                <p class="label-sm text-black/50">Role</p>
                <p class="body-md text-black/75">Product Designer</p>
              </div>
              <div class="flex flex-col gap-1 h-fit">
                <p class="label-sm text-black/50">Scope</p>
                <p class="body-md text-black/75">UX/UI design</p>
              </div>
              <div class="col-span-2 flex flex-col gap-1 h-fit w-full">
                <p class="label-sm text-black/50">Team</p>
                <div class="flex gap-2 items-center">
                  <p class="body-md text-black/75">1 Product manager</p>
                  <p class="body-sm text-black/25">|</p>
                  <p class="body-md text-black/75">2 Engineers</p>
                  <p class="body-sm text-black/25">|</p>
                  <p class="body-md text-black/75">1 Designer (me)</p>
                </div>
              </div>
            </div>
          </div>

          <section class="content-reveal flex flex-col gap-4 p-4">
            <p class="label-sm text-black/50">Overview</p>
            <h2>Section heading</h2>
            <p class="body-md text-black/75">
              Placeholder paragraph. Describe the project context, who it was for, and why it mattered.
            </p>
          </section>

          <img src="/images/alt.jpg" alt="" class="content-reveal aspect-video w-full min-h-0 object-cover shadow-child" />
        </div>

        <!-- AI -->
        <div class="hidden md:block col-span-2 box-parent h-full min-h-0">
          <CaseStudyChat
            project="Project name"
            :suggestions="chatSuggestions"
            entry-animate
            :entry-delay="1"
            scroll-trigger
          />
        </div>
    </main>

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
