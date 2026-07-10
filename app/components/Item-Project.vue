<script setup lang="ts">
import type { EntryProject } from "../settings/projects";

defineProps<{
  project: EntryProject;
}>();
</script>

<template>
    <NuxtLink
        v-if="project.ctaLink"
        :to="project.ctaLink"
        class="group relative col-span-8 flex flex-col gap-4 p-8 shadow-child md:col-span-3"
    >
        
        <!-- Corner hover elements -->
        <img src="/corner_tr.svg" alt="" class="pointer-events-none absolute top-0 right-0 opacity-0 transition-opacity duration-500 ease group-hover:opacity-100" aria-hidden="true" />
        <img src="/corner_bl.svg" alt="" class="pointer-events-none absolute bottom-0 left-0 opacity-0 transition-opacity duration-500 ease group-hover:opacity-100" aria-hidden="true" />

        <!-- Head -->
        <div class="flex flex-col gap-[2px]">
            <div class="flex">
                <p class="body-sm text-black/75">{{project.company}}</p>
                <p class="label-sm ml-auto text-black/75">{{project.date}}</p>
            </div>
            <p class="label-sm text-black/25">{{project.scopes}}</p>
        </div>

        <!-- Thumbnail -->
        <img
            :src="project.imageSrc"
            :alt="project.imageAlt"
            class="aspect-video w-full object-cover shadow-child"
        />

        <!-- Content -->
        <div class="flex flex-col gap-2">
            <h3>{{ project.title }}</h3>
            <p class="body-sm text-black/75">{{ project.description }}</p>
            <span class="link-sm w-fit">{{ project.ctaLabel }}</span>
        </div>
    </NuxtLink>
</template>
