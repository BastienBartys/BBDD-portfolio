<script setup lang="ts">
import type { EntryTestimonial } from "../settings/testimonials";

defineProps<{
  project: EntryTestimonial;
}>();
</script>

<template>
    <div class="box-child-lg flex-col shadow-child">
        <div class="flex flex-col gap-2">
            <h3>{{ project.name }}</h3>
            <div class="flex w-fit px-4 py-2 rounded-full bg-pill">
              <label-sm class="text-white/75">{{ project.companyAndRole }}</label-sm>
            </div>
        </div>
        <div class="flex flex-col gap-2 mt-auto">
            <body-md class="italic text-black/75">{{ project.quote }}</body-md>
            <label-sm class="text-black/50">{{ project.origin }}</label-sm>
        </div>
    </div>
</template>