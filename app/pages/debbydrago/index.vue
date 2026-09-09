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
  description: 'Redefining the meaning of remote work',
})
</script>

<template>
  <!-- Full page -->
  <div class="relative flex flex-col w-full p-0 shadow-main bg-body">

    <div class="relative flex flex-col bg-bg"> 
      <SectionSeparator class="sticky top-0 z-10" />

      <main class="flex flex-col md:grid md:grid-cols-6 md:px-8 w-full">
        
        <!-- Infos and AI -->
        <div class="col-span-2 flex flex-col shadow-child h-full">
          <CaseStudyInfoPanel slug="debby-drago" />
          <CaseStudyChat
              project="Debby-Drago"
              project-slug="debby-drago"
              entry-animate
              :entry-delay="1"
              scroll-trigger
              />
        </div>

        <!-- Case Study Content -->
        <div ref="contentSection" class="col-span-4 box-parent flex flex-col w-full h-fit p-8 gap-4">
          <video class="content-reveal aspect-video w-full min-h-0 object-cover shadow-child" autoplay muted loop playsinline preload="metadata">
            <source src="/videos/holoffice.mp4" type="video/mp4" />
          </video>
          <video class="content-reveal aspect-video w-full min-h-0 object-cover shadow-child" autoplay muted loop playsinline preload="metadata">
            <source src="/videos/holoffice.mp4" type="video/mp4" />
          </video>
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
