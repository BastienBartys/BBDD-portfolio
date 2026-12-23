<script setup lang="ts">
import type { EntryProject } from "../settings/projects";

// A side project card (Figma "Personal Work" frames): company and dates, the title and
// the description over a hairline, then the thumbnail (16:9) to the bottom edge with a
// round arrow button in its corner. 500 × 500 on wide screens, 320 wide on phones. The
// whole card is one link (the title's stretched link); the arrow is its visible cue.
const props = defineProps<{
  project: EntryProject;
}>();

// The description is written with hard line breaks for an older layout; let it flow.
const description = computed(() => props.project.description.replace(/\s*\n\s*/g, " "));
</script>

<template>
  <article
    v-if="project.ctaLink"
    class="group paper-card-raised paper-card-interactive flex w-80 shrink-0 flex-col overflow-hidden border border-hairline-strong lg:h-[500px] lg:w-[500px]"
  >
    <div class="flex flex-col gap-4 border-b border-hairline-strong p-8">
      <div class="flex items-start justify-between gap-4 font-sans text-[12px] uppercase leading-none tracking-[0.08em]">
        <p class="font-medium text-accent/75">{{ project.company }}</p>
        <p class="tabular-nums text-ink/45">{{ project.date }}</p>
      </div>

      <div class="flex flex-col gap-4">
        <h3 class="text-balance font-serif text-[36px] font-normal leading-[1.25] text-ink lg:text-[40px]">
          <NuxtLink :to="project.ctaLink" class="stretched-link" draggable="false">{{ project.title }}</NuxtLink>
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
        class="zoom-on-hover absolute inset-0 size-full object-cover"
      />
    </div>

    <span class="btn btn-paper absolute bottom-8 right-8 size-11 px-0" aria-hidden="true"><span class="arrow-nudge">→</span></span>
  </article>
</template>
