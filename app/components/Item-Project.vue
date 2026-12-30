<script setup lang="ts">
import type { EntryProject } from "../settings/projects";

// A case study card (Figma "Selected Work" frames). Wide screens: the image (4:3) on
// seven columns and the text on five, sides alternating down the list. Phones and
// tablets: the text, then the image with "Read case study" over its corner. The text:
// company and dates, the title, the description and the pills. The whole card is one
// link (the title's stretched link); the buttons are its visible label.
const props = defineProps<{
  project: EntryProject;
  /** Image on the left (wide screens). */
  flipped?: boolean;
}>();

const ctaText = computed(() => props.project.ctaLabel.replace(/\s*→\s*$/, ""));
// The description is written with hard line breaks for an older layout; let it flow.
const description = computed(() => props.project.description.replace(/\s*\n\s*/g, " "));
const tags = computed(
  () =>
    props.project.cardTags ?? [
      ...props.project.scopes.split("·").map((scope) => scope.trim()),
      ...(props.project.previewStack ?? []),
    ],
);

// Under lg the pills sit on one line: when they don't fit, they run as a marquee (as
// in the hero); when they fit, they stay still. The box around them is always there, so
// it is what we watch: the static list is replaced by the marquee, and must come back
// when the card gets wide enough again.
const tagBox = ref<HTMLElement | null>(null);
const tagList = ref<HTMLElement | null>(null);
const marquee = ref(false);
// Width the pills need on one line, measured while the static list is shown.
let tagsWidth = 0;
let resizeObserver: ResizeObserver | null = null;

function measure() {
  const box = tagBox.value;
  if (!box) return;
  if (window.matchMedia("(min-width: 1024px)").matches) {
    marquee.value = false;
    return;
  }
  if (tagList.value) tagsWidth = tagList.value.scrollWidth;
  marquee.value = tagsWidth > box.clientWidth + 1;
}

onMounted(() => {
  measure();
  resizeObserver = new ResizeObserver(measure);
  if (tagBox.value) resizeObserver.observe(tagBox.value);
});
onUnmounted(() => resizeObserver?.disconnect());
</script>

<template>
  <article
    v-if="project.ctaLink"
    data-reveal
    class="group paper-card-raised paper-card-interactive overflow-hidden"
  >
    <div class="grid grid-cols-1 lg:grid-cols-12">
      <!-- Text -->
      <div
        class="flex min-w-0 flex-col gap-4 p-8 lg:col-span-5 lg:justify-between lg:gap-8"
        :class="flipped ? 'lg:col-start-8' : 'lg:col-start-1'"
      >
        <div class="flex items-start justify-between gap-4 font-sans text-[12px] uppercase leading-none tracking-[0.08em] lg:min-h-11">
          <p class="font-medium text-accent/75">{{ project.company }}</p>
          <p class="tabular-nums text-ink/45">{{ project.date }}</p>
        </div>

        <div class="flex flex-col gap-4">
          <h3 class="text-balance font-serif text-[36px] font-normal leading-[1.25] text-ink lg:text-[40px]">
            <NuxtLink :to="project.ctaLink" class="stretched-link">{{ project.title }}</NuxtLink>
          </h3>
          <p class="text-pretty font-sans text-[15px] leading-[1.5] tracking-[-0.01em] text-ink/72 lg:text-[16px]">{{ description }}</p>

          <div ref="tagBox" class="min-w-0">
            <div v-if="marquee" class="hero-skills project-tags -mx-8">
              <div class="hero-skills__track">
                <ul class="hero-skills__group" aria-label="Scope and tools">
                  <li v-for="tag in tags" :key="tag" class="chip project-chip">{{ tag }}</li>
                </ul>
                <ul class="hero-skills__group" aria-hidden="true">
                  <li v-for="tag in tags" :key="tag" class="chip project-chip">{{ tag }}</li>
                </ul>
              </div>
            </div>
            <ul v-else ref="tagList" class="flex gap-4 overflow-hidden lg:flex-wrap" aria-label="Scope and tools">
              <li v-for="tag in tags" :key="tag" class="chip project-chip shrink-0">{{ tag }}</li>
            </ul>
          </div>
        </div>

        <div class="hidden justify-end lg:flex">
          <span class="btn btn-paper" aria-hidden="true">{{ ctaText }} <span class="arrow-nudge">→</span></span>
        </div>
      </div>

      <!-- Image, edge to edge (the card's corners clip it) -->
      <div
        class="relative aspect-[4/3] self-start overflow-hidden lg:col-span-7 lg:row-start-1"
        :class="flipped ? 'lg:col-start-1' : 'lg:col-start-6'"
      >
        <img
          :src="project.imageSrc"
          :alt="project.imageAlt"
          width="1600"
          height="1200"
          loading="lazy"
          decoding="async"
          class="zoom-on-hover absolute inset-0 size-full object-cover"
        />
        <span class="btn btn-paper absolute bottom-8 right-8 lg:hidden" aria-hidden="true">{{ ctaText }} <span class="arrow-nudge">→</span></span>
      </div>
    </div>
  </article>
</template>
