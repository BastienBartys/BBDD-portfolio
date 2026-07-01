<script setup lang="ts">
import type { EntryProject } from "../settings/projects";

defineProps<{
  project: EntryProject;
}>();
</script>

<template>
    <div class="group col-span-8 md:col-span-6 xl:col-span-4 row-span-2 grid grid-cols-8 grid-rows-[auto_auto] md:grid-rows-1 md:grid-cols-6 shadow-child">
        <img
            :src="project.imageSrc"
            :alt="project.imageAlt"
            class="col-start-2 col-span-6 aspect-video w-full object-cover shadow-child md:col-start-1 md:col-span-2 md:aspect-auto md:h-full"
        />
        <!-- content wrapper -->
        <div class="relative col-span-8 md:col-span-4 box-child-lg flex flex-col shadow-child">
            <img src="/corner_tr.svg" alt="" class="pointer-events-none absolute top-0 right-0 opacity-0 transition-opacity duration-500 ease group-hover:opacity-100" aria-hidden="true" />
            <img src="/corner_bl.svg" alt="" class="pointer-events-none absolute bottom-0 left-0 opacity-0 transition-opacity duration-500 ease group-hover:opacity-100" aria-hidden="true" />

            <!-- head wrapper -->
            <div class="flex flex-col gap-2">
                <h3>{{ project.title }}</h3>
                <div class="flex w-fit px-4 py-2 rounded-full bg-pill">
                    <p class="label-sm text-white/75">{{ project.originAndDate }}</p>
                </div>
            </div>
            <!-- text wrapper -->
            <div class="flex flex-col gap-2 pt-4 mt-auto">
                <p class="body-sm text-black/75">{{ project.description }}</p>
                <NuxtLink v-if="project.ctaLink" :to="project.ctaLink" class="link-sm w-fit">{{ project.ctaLabel }}</NuxtLink>
                <p v-else class="link-sm cursor-pointer w-fit">{{ project.ctaLabel }}</p>
            </div>
        </div>
    </div>
</template>