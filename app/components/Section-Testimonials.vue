<script setup lang="ts">
import { testimonials } from "../settings/testimonials";

// One row of three on desktop.
const shownTestimonials = testimonials.slice(0, 3);
</script>

<template>
    <div class="flex flex-col">
        <div class="flex flex-col gap-2 px-8 py-4 items-start md:flex-row md:items-center">
            <p class="text-[21px] leading-[24px] text-black/75 mr-auto">Words from Colleagues and Freelance Clients</p>
            <a
                href="https://www.linkedin.com/in/bb-dd/details/recommendations/"
                target="_blank"
                rel="noopener noreferrer"
                class="link-sm w-fit"
            >View reviews on LinkedIn</a>
        </div>
        <div class="box-parent flex flex-col md:grid md:grid-cols-[32px_repeat(6,1fr)_32px]">
            <ItemGrid />
            <ItemTestimonials
                v-for="testimonial in shownTestimonials"
                :key="testimonial.name"
                :project="testimonial"
                class="col-span-2"
            />
            <ItemGrid />
        </div>
    </div>
</template>
