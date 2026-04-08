<script setup lang="ts">
import { testimonial } from "../settings/testimonials";

const testimonial = testimonial.slice(0, 3);
</script>

<template>
    <div class="box-parent h-[320px]">
        <div class="box-child-md flex-col col-span-2 shadow-child">
            <h2 class="">Words from colleagues and freelance clients</h2>
            <link-sm class="w-fit">view reviews on linkedin</link-sm>
        </div>
        <ItemTestimonials v-if="testimonial[0]" :project="testimonial[0]" class="col-span-2"></ItemTestimonials>
        <ItemTestimonials v-if="testimonial[1]" :project="testimonial[1]" class="col-span-2"></ItemTestimonials>
        <ItemTestimonials v-if="testimonial[2]" :project="testimonial[2]" class="col-span-2"></ItemTestimonials>
    </div>
</template>
