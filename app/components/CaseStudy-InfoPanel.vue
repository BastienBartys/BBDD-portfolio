<script setup lang="ts">
import gsap from "gsap";

const props = defineProps<{
  slug: string;
}>();

const project = useProject(props.slug);

const title = computed(() => project?.previewTitle ?? project?.company ?? "");
const client = computed(() => project?.previewClient ?? project?.company ?? "");
const hasPreview = computed(() => Boolean(project?.previewIntro?.length));

const panelRef = ref<HTMLElement | null>(null);
let ctx: gsap.Context | null = null;

onMounted(async () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  await nextTick();

  ctx = gsap.context(() => {
    const infoItems = panelRef.value?.querySelectorAll(".info-reveal");
    if (infoItems?.length) {
      gsap.to(infoItems, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.04,
        ease: "power2.out",
      });
    }
  }, panelRef);
});

onUnmounted(() => {
  ctx?.revert();
});
</script>

<template>
  <div
    v-if="hasPreview && project"
    ref="panelRef"
    class="info-panel box-parent col-span-2 h-full"
  >
    <div class="sticky top-0">
      <div class="flex flex-col w-full p-4">
        <h1 class="info-reveal mb-2">{{ title }}</h1>
        <p
          v-for="(paragraph, index) in project.previewIntro"
          :key="index"
          class="info-reveal mb-4 body-sm text-black/75"
        >
          {{ paragraph }}
        </p>
        <span v-if="project.previewCaseStudyLink" class="info-reveal block w-fit">
          <NuxtLink :to="project.previewCaseStudyLink" class="link-sm w-fit">
            Read the full case study →
          </NuxtLink>
        </span>
      </div>

      <div
        class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-t border-[#e0e0e0]"
      >
        <p class="col-span-1 w-fit label-sm text-black/50">Client</p>
        <p class="col-span-3 w-fit body-sm text-black/75">{{ client }}</p>
      </div>

      <div
        v-if="project.previewTeam?.length"
        class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]"
      >
        <p class="col-span-1 w-fit label-sm text-black/50">Team</p>
        <p class="col-span-3 w-fit body-sm text-black/75">
          <template v-for="(line, index) in project.previewTeam" :key="line">
            <br v-if="index > 0" />
            {{ line }}
          </template>
        </p>
      </div>

      <div
        v-if="project.previewRole?.length"
        class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]"
      >
        <p class="col-span-1 w-fit label-sm text-black/50">Role</p>
        <p class="col-span-3 w-fit body-sm text-black/75">
          <template v-for="(line, index) in project.previewRole" :key="line">
            <br v-if="index > 0" />
            {{ line }}
          </template>
        </p>
      </div>

      <div
        v-if="project.previewScope?.length"
        class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]"
      >
        <p class="col-span-1 w-fit label-sm text-black/50">Scope</p>
        <p class="col-span-3 w-fit body-sm text-black/75">
          <template v-for="(line, index) in project.previewScope" :key="line">
            <br v-if="index > 0" />
            {{ line }}
          </template>
        </p>
      </div>

      <div
        v-if="project.previewStack?.length"
        class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]"
      >
        <p class="col-span-1 w-fit label-sm text-black/50">Stack</p>
        <p class="col-span-3 w-fit body-sm text-black/75">
          <template v-for="(line, index) in project.previewStack" :key="line">
            <br v-if="index > 0" />
            {{ line }}
          </template>
        </p>
      </div>

      <div
        class="info-reveal grid grid-cols-4 w-full p-4 py-2 border-b border-[#e0e0e0]"
      >
        <p class="col-span-1 w-fit label-sm text-black/50">Year</p>
        <p class="col-span-3 w-fit body-sm text-black/75">{{ project.date }}</p>
      </div>

      <div class="flex flex-col w-full p-4">
        <span class="info-reveal block w-fit">
          <NuxtLink to="/#projects" class="link-sm w-fit">
            ← Back to home
          </NuxtLink>
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.info-reveal {
  opacity: 0;
  transform: translateY(20px);
}

@media (prefers-reduced-motion: reduce) {
  .info-reveal {
    opacity: 1;
    transform: none;
  }
}
</style>
