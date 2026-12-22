<script setup lang="ts">
import type { EntryProject } from "../settings/projects";

// A case study card, built like the hero card: a header strip above a hairline
// (company and scope on the left, the call to action on the right), the title and
// the facts on the left, and the visual edge to edge on the right with one paper chip.
// No index numerals: every figure on the card says something about the project.
const props = defineProps<{
  project: EntryProject;
}>();

const scopes = computed(() => props.project.scopes.split("·").map((scope) => scope.trim()).join(" · "));
// The card draws its own animated arrow after the label.
const ctaText = computed(() => props.project.ctaLabel.replace(/\s*→\s*$/, ""));
// The description is written with hard line breaks for the old layout; let it flow.
const description = computed(() => props.project.description.replace(/\s*\n\s*/g, " "));
const facts = computed(() =>
  [
    { label: "Role", value: props.project.previewRole?.slice(0, 2).join(", ") },
    { label: "Team", value: props.project.previewTeam?.join(", ") },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value)),
);
const stack = computed(() => props.project.previewStack ?? []);
</script>

<template>
  <article
    v-if="project.ctaLink"
    data-reveal
    class="group paper-card-raised paper-card-interactive overflow-hidden"
  >
    <!-- Strip: the hero header's pattern. -->
    <div class="flex min-h-20 items-center justify-between gap-4 px-6 py-4 sm:px-8">
      <div class="flex min-w-0 flex-col gap-1 sm:gap-0.5">
        <p class="font-serif text-[20px] leading-none text-ink/90 sm:leading-6">{{ project.company }}</p>
        <p class="truncate font-sans text-[12px] font-medium uppercase leading-none tracking-[0.08em] text-ink/45 sm:text-[11px] sm:leading-4">
          {{ scopes }}
        </p>
      </div>
      <span class="btn btn-paper shrink-0 max-sm:size-11 max-sm:p-0" aria-hidden="true">
        <span class="max-sm:hidden">{{ ctaText }}</span>
        <span class="arrow-nudge">→</span>
      </span>
    </div>

    <div class="hairline-t grid grid-cols-1 lg:min-h-[520px] lg:grid-cols-12">
      <!-- Text -->
      <div class="flex min-w-0 flex-col justify-between gap-8 p-6 sm:p-8 lg:col-span-5">
        <div class="flex flex-col gap-4">
          <h3 class="text-balance font-serif text-[36px] font-normal leading-[1.05] text-ink lg:text-[44px]">
            <NuxtLink :to="project.ctaLink" class="stretched-link">{{ project.title }}</NuxtLink>
          </h3>
          <p class="max-w-[46ch] text-pretty font-sans text-[16px] leading-[1.5] tracking-[-0.01em] text-ink/72">
            {{ description }}
          </p>
        </div>

        <div class="flex flex-col gap-6">
          <dl v-if="facts.length" class="grid grid-cols-2 gap-4">
            <div v-for="fact in facts" :key="fact.label" class="flex flex-col gap-1.5">
              <dt class="font-sans text-[12px] font-medium uppercase leading-none tracking-[0.08em] text-ink/45">{{ fact.label }}</dt>
              <dd class="font-sans text-[14px] leading-[1.4] tracking-[-0.01em] text-ink">{{ fact.value }}</dd>
            </div>
          </dl>
          <ul v-if="stack.length" class="flex flex-wrap gap-2" aria-label="Tools">
            <li v-for="tool in stack" :key="tool" class="chip project-chip">{{ tool }}</li>
          </ul>
        </div>
      </div>

      <!-- Visual, edge to edge (the card's corners clip it), with the dates. -->
      <div class="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto">
        <img
          :src="project.imageSrc"
          :alt="project.imageAlt"
          width="1600"
          height="1000"
          loading="lazy"
          decoding="async"
          class="zoom-on-hover absolute inset-0 size-full object-cover"
        />
        <div class="absolute right-4 top-4 flex flex-col gap-1 rounded-[16px] bg-paper/95 px-4 py-3 shadow-card backdrop-blur-md">
          <span class="font-sans text-[12px] font-medium uppercase leading-none tracking-[0.08em] text-ink/45">Timeline</span>
          <span class="font-sans text-[14px] font-medium leading-none tracking-[-0.01em] tabular-nums text-ink">{{ project.date }}</span>
        </div>
      </div>
    </div>
  </article>
</template>
