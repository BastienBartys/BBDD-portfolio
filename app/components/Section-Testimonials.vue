<script setup lang="ts">
import { testimonials } from "../settings/testimonials";

const EntryTestimonials = testimonials.slice(0, 3);
</script>

<template>
    <div class="flex flex-col">
        <div class="flex flex-col gap-2 px-8 py-4 items-start md:flex-row md:items-center">
            <p class="text-[21px] leading-[24px] text-black/75 mr-auto">Words from Colleagues and Freelance Clients</p>
            <p class="link-sm w-fit">View reviews on LinkedIn</p>
        </div>
        <div class="box-parent flex flex-col md:grid md:grid-cols-[32px_repeat(6,1fr)_32px]">
            <ItemGrid />
            <ItemTestimonials v-if="EntryTestimonials[0]" :project="EntryTestimonials[0]" class="col-span-2"></ItemTestimonials>
            <ItemTestimonials v-if="EntryTestimonials[1]" :project="EntryTestimonials[1]" class="col-span-2"></ItemTestimonials>
            <ItemTestimonials v-if="EntryTestimonials[2]" :project="EntryTestimonials[2]" class="col-span-2"></ItemTestimonials>
            <ItemTestimonials v-if="EntryTestimonials[3]" :project="EntryTestimonials[3]" class="col-span-2"></ItemTestimonials>
            <ItemGrid />
        </div>
    </div>
</template>