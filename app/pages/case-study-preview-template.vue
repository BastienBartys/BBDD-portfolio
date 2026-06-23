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

const infoPanel = ref<HTMLElement | null>(null)
const contentSection = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  await nextTick()

  ctx = gsap.context(() => {
    const infoItems = infoPanel.value?.querySelectorAll('.info-reveal')
    if (infoItems?.length) {
      gsap.to(infoItems, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.04,
        ease: 'power2.out',
      })
    }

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
        <!-- Info panel -->
        <div ref="infoPanel" class="info-panel box-parent col-span-2 h-full">
            <div class="sticky top-0">
                <div class="flex flex-col w-full p-4">
                    <h1 class="info-reveal mb-2">Project name</h1>
                    <p class="info-reveal mb-4 body-sm text-black/75">Short project summary. Describe the context, the challenge, and the outcome in two or three sentences.</p>
                    <span class="info-reveal block w-fit">
                      <NuxtLink to="/case-study-template" class="link-sm w-fit">Read the full case study →</NuxtLink>
                    </span>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-t border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Client</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">Client name</p>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Team</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">
                        1 Product manager<br>
                        2 Engineers<br>
                        1 Designer (me)
                    </p>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Role</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">
                        Product designer<br>
                        UX/UI designer
                    </p>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Scope</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">End-to-end product design</p>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Stack</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">
                        Figma<br>
                        Tool name<br>
                        Tool name
                    </p>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Year</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">20XX–20XX</p>
                </div>

                <div class="flex flex-col w-full p-4">
                    <span class="info-reveal block w-fit">
                      <NuxtLink to="/" class="link-sm w-fit">← Back to home</NuxtLink>
                    </span>
                </div>
            </div>
        </div>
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
.info-reveal {
  opacity: 0;
  transform: translateY(20px);
}

.content-reveal {
  opacity: 0;
  transform: translateY(20px);
}

@media (prefers-reduced-motion: reduce) {
  .info-reveal,
  .content-reveal {
    opacity: 1;
    transform: none;
  }
}
</style>
