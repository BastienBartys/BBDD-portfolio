<script setup lang="ts">
import { testimonials } from "../settings/testimonials";

const EntryTestimonials = testimonials.slice(0, 3);
</script>

<template>
    <div class="box-parent flex flex-col md:grid md:grid-cols-8 md:h-[320px]">
        <div class="box-child-md flex-col col-span-2 shadow-child">
            <h2>Words from colleagues and freelance clients</h2>
            <p class="link-sm w-fit">View reviews on LinkedIn →</p>
        </div>
        <ItemTestimonials v-if="EntryTestimonials[0]" :project="EntryTestimonials[0]" class="col-span-2"></ItemTestimonials>
        <ItemTestimonials v-if="EntryTestimonials[1]" :project="EntryTestimonials[1]" class="col-span-2"></ItemTestimonials>
        <ItemTestimonials v-if="EntryTestimonials[2]" :project="EntryTestimonials[2]" class="col-span-2"></ItemTestimonials>
    </div>
</template>