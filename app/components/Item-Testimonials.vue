<script setup lang="ts">
import type { EntryTestimonial } from "../settings/testimonials";

defineProps<{
  project: EntryTestimonial;
}>();
</script>

<template>
    <div class="box-child-lg flex flex-col shadow-child">
        <div class="flex flex-col gap-2">
            <h3>{{ project.name }}</h3>
            <div class="flex w-fit px-4 py-2 rounded-full bg-pill">
              <p class="label-sm text-white/75">{{ project.companyAndRole }}</p>
            </div>
        </div>
        <div class="flex flex-col gap-2 mt-auto">
            <p class="body-md italic text-black/75" v-html="project.quote"></p>
            <p class="label-sm text-black/50">{{ project.origin }}</p>
        </div>
    </div>
</template>