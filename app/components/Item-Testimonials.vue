<script setup lang="ts">
import type { EntryTestimonial } from "../settings/testimonials";

defineProps<{
  project: EntryTestimonial;
}>();
</script>

<template>
    <div class="flex flex-col p-8 gap-2 shadow-child">
        <div class="flex flex-col">
            <p class="font-[21px] font-leading-[24px] text-black/75">{{ project.name }}</p>
            <p class="label-sm text-black/25">{{ project.companyAndRole }}</p>
        </div>
        <p class="body-sm italic text-black/75" v-html="project.quote"></p>
        <p class="label-sm text-black/50">{{ project.origin }}</p>
    </div>
</template>