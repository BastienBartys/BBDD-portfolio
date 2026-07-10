<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionFooter from '~/components/Section-Footer.vue';

gsap.registerPlugin(ScrollTrigger)

const project = useProject('debby-drago');

const { tm, rt } = useI18n();
const holofficeSuggestions = computed(() => {
  const items = tm('case_study_chat.holoffice_suggestions');
  return Array.isArray(items) ? items.map((item) => rt(item)) : [];
});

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
  title: 'Holoffice Case Study · 2022–2025',
  description: 'Redefining the meaning of remote work',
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
                    <h1 class="info-reveal mb-2">Holoffice</h1>
                    <p class="info-reveal mb-4 body-sm text-black/75">
                      Holoffice is a virtual workspace designed to recreate the social dynamics of a physical office for remote teams through shared digital spaces.
                    </p>
                    <p class="info-reveal mb-4 body-sm text-black/75">
                      Working directly with the CEO and engineers, I translated user research into product features, user journeys, and prototypes that emphasized collective awareness and cross-team collaboration.
                    </p>
                    <span class="info-reveal block w-fit">
                      <NuxtLink to="/holoffice/case-study" class="link-sm w-fit">Read the full case study →</NuxtLink>
                    </span>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-t border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Client</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">Holoffice</p>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Team</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">
                        1 CEO<br>
                        3 Engineers<br>
                        1 Designer (me)
                    </p>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Role</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">
                        Product designer<br>
                        3D designer<br>
                        UX/UI designer<br>
                        Brand designer
                    </p>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Scope</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">
                      Owned product discovery<br>
                      and UX design for Holoffice</p>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Stack</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">
                        Holoffice<br>
                        Figma<br>
                        Wordpress<br>
                        After Effect<br>
                        Blender
                    </p>
                </div>
                <div class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]">
                    <p class="col-span-1 w-fit label-sm text-black/50">Year</p>
                    <p class="col-span-3 w-fit body-sm text-black/75">{{ project?.date }}</p>
                </div>

                <div class="flex flex-col w-full p-4">
                    <span class="info-reveal block w-fit">
                      <NuxtLink to="/#projects" class="link-sm w-fit">← Back to home</NuxtLink>
                    </span>
                </div>
            </div>
        </div>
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
