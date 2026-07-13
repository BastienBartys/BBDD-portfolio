<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionFooter from '~/components/Section-Footer.vue';

gsap.registerPlugin(ScrollTrigger)

const { tm, rt } = useI18n();
const holofficeSuggestions = computed(() => {
  const items = tm('case_study_chat.holoffice_suggestions');
  return Array.isArray(items) ? items.map((item) => rt(item)) : [];
});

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
  <div class="relative flex flex-col w-full p-0 md:p-4 shadow-main">

    <SectionHeader/>

    <main class="flex flex-col md:grid md:grid-cols-8 w-full">
        <CaseStudyInfoPanel slug="debby-drago" />
        <!-- Content -->
        <div ref="contentSection" class="col-span-4 box-parent w-full">

        <div class="content-reveal box-parent bg-body p-4">
            <video class="aspect-video w-full min-h-0 object-cover shadow-child" autoplay muted loop playsinline preload="metadata">
              <source src="/videos/holoffice.mp4" type="video/mp4" />
            </video>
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
                  <p class="body-md text-black/75">1 CEO</p>
                  <p class="body-sm text-black/25">|</p>
                  <p class="body-md text-black/75">3 Engineers</p>
                  <p class="body-sm text-black/25">|</p>
                  <p class="body-md text-black/75">1 Designer (me)</p>
                </div>
              </div>
            </div>
          </div>

          <video class="content-reveal aspect-video w-full min-h-0 object-cover shadow-child" autoplay muted loop playsinline preload="metadata">
              <source src="/videos/holoffice.mp4" type="video/mp4" />
            </video>
        </div>

        <!-- AI -->
        <div class="overflow-hidden hidden md:block col-span-2 box-parent h-full min-h-0">
          <CaseStudyChat
            project="Holoffice"
            project-slug="holoffice"
            :suggestions="holofficeSuggestions"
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
