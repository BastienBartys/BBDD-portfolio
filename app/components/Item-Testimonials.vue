<script setup lang="ts">
import { testimonials } from "~/settings/testimonials";
import type { TestimonialEntry } from "../settings/testimonials";

defineProps<{
  project: TestimonialEntry;
}>();
</script>

<template>
    <div class="box-child-lg flex-col shadow-child">
        <div class="flex flex-col gap-2">
            <h3>Name N.</h3>
            <div class="flex w-fit px-4 py-2 rounded-full bg-pill">
              <label-sm class="text-white/75">{{testimonials.companyAndRole}}</label-sm>
            </div>
        </div>
        <div class="flex flex-col gap-2 mt-auto">
            <body-md class="italic text-black/75">this is the testimonial placeholder this is the testimonial placeholder this is the testimonial placeholder this is the testimonial placeholder</body-md>
            <label-sm class="text-black/50">Origin</label-sm>
        </div>
    </div>
</template>