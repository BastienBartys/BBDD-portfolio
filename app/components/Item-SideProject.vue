<script setup lang="ts">
import type { EntryProject } from "../settings/projects";

const props = defineProps<{
  project: EntryProject;
  index: number;
}>();

const number = computed(() => String(props.index + 1).padStart(2, "0"));
const ctaText = computed(() => props.project.ctaLabel.replace(/\s*→\s*$/, ""));
</script>

<template>
    <article
        v-if="project.ctaLink"
        data-reveal
        class="group paper-card paper-card-interactive flex flex-col gap-5 p-2.5 sm:p-3"
    >
        <div class="paper-frame aspect-[16/10]">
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

        <div class="flex flex-1 flex-col gap-3 px-2.5 pb-3 sm:px-4 sm:pb-4">
            <div class="flex items-center justify-between gap-4">
                <span class="flex items-center gap-2">
                    <span class="index-numeral text-[20px]" aria-hidden="true">{{ number }}</span>
                    <span class="eyebrow">{{ project.company }}</span>
                </span>
                <span class="text-meta">{{ project.date }}</span>
            </div>

            <h3 class="display-md text-balance">
                <NuxtLink :to="project.ctaLink" class="stretched-link">{{ project.title }}</NuxtLink>
            </h3>
            <p class="text-meta">{{ project.scopes }}</p>
            <p class="text-body text-pretty">{{ project.description }}</p>

            <span class="mt-auto flex items-center gap-1.5 pt-2 font-sans text-[14px] font-medium tracking-[-0.01em] text-accent">
                {{ ctaText }} <span class="arrow-nudge" aria-hidden="true">→</span>
            </span>
        </div>
    </article>
</template>
