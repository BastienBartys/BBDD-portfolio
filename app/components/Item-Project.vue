<script setup lang="ts">
import type { EntryProject } from "../settings/projects";

defineProps<{
  project: EntryProject;
}>();
</script>

<template>
    <div class="col-span-6 row-span-2 grid grid-cols-6 shadow-child">
        <img
            :src="project.imageSrc"
            :alt="project.imageAlt"
            class="col-span-2 h-full w-full min-h-0 object-cover shadow-child"
        />
        <!-- content wrapper -->
        <div class="col-span-4 flex flex-col p-8 shadow-child">
            <!-- head wrapper -->
            <div class="flex flex-col gap-2">
                <h3>{{ project.title }}</h3>
                <div class="flex w-fit px-4 py-2 rounded-full bg-black">
                    <label-sm class="text-white/75">{{ project.originAndDate }}</label-sm>
                </div>
            </div>
            <!-- text wrapper -->
            <div class="flex flex-col gap-2 mt-auto">
                <body-md class="text-black/75">{{ project.description }}</body-md>
                <link-sm class="cursor-pointer w-fit">{{ project.ctaLabel }}</link-sm>
            </div>
        </div>
    </div>
</template>