<script setup lang="ts">
import { testimonials } from "../settings/testimonials";

// One row of three on wide screens, stacked on phones and tablets.
const shownTestimonials = testimonials.slice(0, 3);
</script>

<template>
    <section id="testimonials" aria-labelledby="testimonials-title" class="flex flex-col gap-8">
        <ItemSectionHeading
            eyebrow="Testimonials"
            title="Words from Colleagues and Freelance Clients"
            heading-id="testimonials-title"
        >
            <a
                href="https://www.linkedin.com/in/bb-dd/details/recommendations/"
                target="_blank"
                rel="noopener noreferrer"
                class="group btn btn-paper"
            >View reviews on LinkedIn <span class="arrow-nudge" aria-hidden="true">↗</span></a>
        </ItemSectionHeading>

        <ul class="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <li v-for="testimonial in shownTestimonials" :key="testimonial.name">
                <ItemTestimonials :testimonial="testimonial" />
            </li>
        </ul>
    </section>
</template>
