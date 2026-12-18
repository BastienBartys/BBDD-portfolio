<script setup lang="ts">
import type { EntryProject } from "../settings/projects";

const props = defineProps<{
  project: EntryProject;
  /** Position in Selected Work, 0 first: drives the index number and the layout side. */
  index: number;
}>();

const number = computed(() => String(props.index + 1).padStart(2, "0"));
// Odd cards put the image on the right, so the column reads as a zigzag.
const flipped = computed(() => props.index % 2 === 1);
const scopes = computed(() => props.project.scopes.split("·").map((scope) => scope.trim()));
// The card draws its own animated arrow after the label.
const ctaText = computed(() => props.project.ctaLabel.replace(/\s*→\s*$/, ""));
</script>

<template>
  <article
    v-if="project.ctaLink"
    data-reveal
    class="group paper-card paper-card-interactive p-2.5 sm:p-3 lg:p-4"
  >
    <div class="grid gap-3 lg:grid-cols-12 lg:gap-4">
      <!-- Image -->
      <div
        class="paper-frame aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[500px]"
        :class="flipped ? 'lg:order-2' : undefined"
      >
        <img
          :src="project.imageSrc"
          :alt="project.imageAlt"
          width="1600"
          height="1000"
          loading="lazy"
          decoding="async"
          class="zoom-on-hover absolute inset-0 size-full object-cover"
        />
      </div>

      <!-- Text -->
      <div class="flex flex-col gap-8 px-2.5 pb-3 pt-4 sm:px-4 sm:pb-4 lg:col-span-5 lg:justify-between lg:gap-10 lg:p-8">
        <div class="flex items-start justify-between gap-4">
          <span class="index-numeral text-[56px] lg:text-[80px]" aria-hidden="true">{{ number }}</span>
          <span class="text-meta pt-2">{{ project.date }}</span>
        </div>

        <div class="flex flex-col gap-4">
          <p class="eyebrow">{{ project.company }}</p>
          <h3 class="display-lg text-balance">
            <NuxtLink :to="project.ctaLink" class="stretched-link">{{ project.title }}</NuxtLink>
          </h3>
          <p class="text-body max-w-[46ch] text-pretty">{{ project.description }}</p>
        </div>

        <div class="flex flex-col gap-5">
          <ul class="flex flex-wrap gap-1.5" aria-label="Scope">
            <li v-for="scope in scopes" :key="scope" class="chip">{{ scope }}</li>
          </ul>
          <div class="hairline-t flex items-center justify-between gap-4 pt-5">
            <span class="font-sans text-[14px] font-medium tracking-[-0.01em] text-accent">{{ ctaText }}</span>
            <span
              class="grid size-11 place-items-center rounded-full bg-paper text-ink/70 card-hairline transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
              aria-hidden="true"
            >
              <span class="arrow-nudge font-sans text-[16px]">→</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  </article>
</template>
