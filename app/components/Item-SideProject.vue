<script setup lang="ts">
import type { EntryProject } from "../settings/projects";

// A side project card (Figma "Personal Work" frames): company and dates, the title and
// the description over a hairline, then the thumbnail (16:9) to the bottom edge with a
// round arrow button in its corner. 500 × 500 on wide screens, 320 wide on phones.
// With a page (`ctaLink`), the whole card is one link (the title's stretched link) and
// the arrow is its visible cue. Without one (issue #70), the card is plain and a
// "Coming soon" tag takes the arrow's place.
const props = defineProps<{
  project: EntryProject;
}>();

// The description is written with hard line breaks for an older layout; let it flow.
const description = computed(() => props.project.description.replace(/\s*\n\s*/g, " "));
</script>

<template>
  <article
    class="paper-card-raised relative flex w-80 shrink-0 flex-col overflow-hidden border border-hairline-strong lg:h-[500px] lg:w-[500px]"
    :class="{ 'group paper-card-interactive': project.ctaLink }"
  >
    <div class="flex flex-col gap-4 border-b border-hairline-strong p-8">
      <div class="flex items-start justify-between gap-4 font-sans text-[12px] uppercase leading-none tracking-[0.08em]">
        <p class="font-medium text-accent/75">{{ project.company }}</p>
        <p class="tabular-nums text-ink/45">{{ project.date }}</p>
      </div>

      <div class="flex flex-col gap-4">
        <h3 class="text-balance font-serif text-[36px] font-normal leading-[1.25] text-ink lg:text-[40px]">
          <NuxtLink v-if="project.ctaLink" :to="project.ctaLink" class="stretched-link" draggable="false">{{ project.title }}</NuxtLink>
          <template v-else>{{ project.title }}</template>
        </h3>
        <p class="text-pretty font-sans text-[15px] leading-[1.5] tracking-[-0.01em] text-ink/72 lg:text-[16px]">{{ description }}</p>
      </div>
    </div>

    <!-- Thumbnail, edge to edge; it fills what the text leaves (the card clips it) -->
    <div class="relative aspect-video shrink-0 grow overflow-hidden">
      <img
        :src="project.imageSrc"
        :alt="project.imageAlt"
        width="1200"
        height="675"
        loading="lazy"
        decoding="async"
        draggable="false"
        class="absolute inset-0 size-full object-cover"
        :class="{ 'zoom-on-hover': project.ctaLink }"
      />
    </div>

    <span v-if="project.ctaLink" class="btn btn-paper absolute bottom-8 right-8 size-11 px-0" aria-hidden="true"><span class="arrow-nudge">→</span></span>
    <span v-else class="chip absolute bottom-8 right-8">Coming soon</span>
  </article>
</template>
