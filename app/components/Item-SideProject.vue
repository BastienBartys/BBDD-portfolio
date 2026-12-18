<script setup lang="ts">
import type { EntryProject } from "../settings/projects";

defineProps<{
  project: EntryProject;
  index: number;
}>();
</script>

<template>
    <NuxtLink
        v-if="project.ctaLink"
        :to="project.ctaLink"
        class="gray-card group relative flex flex-col gap-4 p-6"
    >
        <!-- Corner hover elements, same language as the Selected Work cards -->
        <img src="/corner_tr.svg" alt="" class="pointer-events-none absolute top-0 right-0 opacity-0 transition-opacity duration-500 ease group-hover:opacity-100" aria-hidden="true" />
        <img src="/corner_bl.svg" alt="" class="pointer-events-none absolute bottom-0 left-0 opacity-0 transition-opacity duration-500 ease group-hover:opacity-100" aria-hidden="true" />

        <!-- Index + date -->
        <div class="flex items-center justify-between">
            <span class="label-sm text-black/25">{{ String(index + 1).padStart(2, "0") }}</span>
            <span class="label-sm text-black/25">{{ project.date }}</span>
        </div>

        <!-- Thumbnail -->
        <img
            :src="project.imageSrc"
            :alt="project.imageAlt"
            class="aspect-video w-full object-cover shadow-child"
            loading="lazy"
        />

        <!-- Content -->
        <div class="flex flex-col gap-2">
            <h3>{{ project.title }}</h3>
            <div class="flex items-center gap-2">
                <p class="body-sm text-black/75">{{ project.company }}</p>
                <p class="label-sm text-black/25">|</p>
                <p class="label-sm text-black/25">{{ project.scopes }}</p>
            </div>
            <p class="body-sm text-black/75 lg:whitespace-pre-line">{{ project.description }}</p>
            <span class="link-sm w-fit">{{ project.ctaLabel }}</span>
        </div>
    </NuxtLink>
</template>
