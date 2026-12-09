<script setup lang="ts">
import gsap from "gsap";
import { getProject } from "~/settings/projects";

const props = defineProps<{
  slug: string;
}>();

const project = getProject(props.slug);

const title = computed(() => project?.previewTitle ?? project?.title ?? "");
const company = computed(() => project?.previewClient ?? project?.company ?? "");
const hasPreview = computed(() => Boolean(project?.previewIntro?.length));

// While the chat is in mobile focused mode, only the title stays visible.
const layout = useCaseStudyChatLayout();
const compact = computed(() => layout?.expanded.value ?? false);

const panelRef = ref<HTMLElement | null>(null);
const revealed = ref(false);
let ctx: gsap.Context | null = null;

onMounted(async () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealed.value = true;
    return;
  }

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
        onComplete: () => {
          revealed.value = true;
        },
      });
    } else {
      revealed.value = true;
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
    data-info-panel
    class="z-5 grow flex flex-col w-full shadow-child h-fit"
    :class="[
      revealed ? 'is-revealed' : '',
      compact ? 'panel-compact items-center text-center gap-0 px-8 py-4' : 'sticky top-8 gap-4 p-8',
    ]"
  >
    <div
      class="flex w-full justify-between overflow-hidden"
      :class="compact ? 'h-0 opacity-0 pointer-events-none' : ''"
    >
      <p class="info-reveal label-sm text-black/50">{{ company }}</p>
      <NuxtLink to="/#work" class="info-reveal link-sm">Close ×</NuxtLink>
    </div>

    <p class="info-reveal">
      <span
        data-shared="title"
        class="inline-block"
        :class="compact ? 'text-[20px] leading-[24px]' : 'text-[24px] leading-[32px]'"
      >
        {{ title }}
      </span>
    </p>

    <div
      class="flex flex-col gap-4 overflow-hidden"
      :class="compact ? 'h-0 opacity-0 pointer-events-none' : ''"
    >
      <p
        v-for="(paragraph, index) in project.previewIntro"
        :key="index"
        class="info-reveal body-sm text-black/75"
      >
        {{ paragraph }}
      </p>

      <div class="flex flex-col gap-2 pt-4">
        <div class="info-reveal grid grid-cols-[minmax(4.5rem,1fr)_3fr] w-full">
          <p class="w-fit label-sm text-black/50">Timeline</p>
          <p class="w-fit body-sm text-black/75">{{ project.date }}</p>
        </div>

        <div
          v-if="project.previewTeam?.length"
          class="info-reveal grid grid-cols-[minmax(4.5rem,1fr)_3fr] w-full"
        >
          <p class="w-fit label-sm text-black/50">Team</p>
          <p class="w-fit body-sm text-black/75">
            <template v-for="(line, index) in project.previewTeam" :key="line">
              <br v-if="index > 0" />
              {{ line }}
            </template>
          </p>
        </div>

        <div
          v-if="project.previewRole?.length"
          class="info-reveal grid grid-cols-[minmax(4.5rem,1fr)_3fr] w-full"
        >
          <p class="w-fit label-sm text-black/50">Role</p>
          <p class="w-fit body-sm text-black/75">
            <template v-for="(line, index) in project.previewRole" :key="line">
              <br v-if="index > 0" />
              {{ line }}
            </template>
          </p>
        </div>

        <div
          v-if="project.previewScope?.length"
          class="info-reveal grid grid-cols-[minmax(4.5rem,1fr)_3fr] w-full"
        >
          <p class="w-fit label-sm text-black/50">Scope</p>
          <p class="w-fit body-sm text-black/75">
            <template v-for="(line, index) in project.previewScope" :key="line">
              <br v-if="index > 0" />
              {{ line }}
            </template>
          </p>
        </div>

        <div
          v-if="project.previewStack?.length"
          class="info-reveal grid grid-cols-[minmax(4.5rem,1fr)_3fr] w-full"
        >
          <p class="w-fit label-sm text-black/50">Stack</p>
          <p class="w-fit body-sm text-black/75">
            <template v-for="(line, index) in project.previewStack" :key="line">
              <br v-if="index > 0" />
              {{ line }}
            </template>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Don't take the chat's space when the sidebar fills the viewport. */
.panel-compact {
  flex-grow: 0;
  flex-shrink: 0;
}

.info-reveal {
  opacity: 0;
  transform: translateY(20px);
}

.is-revealed .info-reveal {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .info-reveal {
    opacity: 1;
    transform: none;
  }
}
</style>
