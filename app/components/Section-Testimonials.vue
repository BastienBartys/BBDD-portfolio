<script setup lang="ts">
import { testimonials } from "../settings/testimonials";

// One row of three on desktop; the middle card sits a little lower for rhythm (translate, so the row keeps one height).
const shownTestimonials = testimonials.slice(0, 3);
</script>

<template>
    <section id="testimonials" aria-labelledby="testimonials-title" class="flex flex-col gap-10 lg:gap-14">
        <ItemSectionHeading
            index="03"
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

        <ul class="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5 lg:gap-6">
            <li
                v-for="(testimonial, index) in shownTestimonials"
                :key="testimonial.name"
                :class="index === 1 ? 'lg:translate-y-12' : undefined"
            >
                <ItemTestimonials :testimonial="testimonial" />
            </li>
        </ul>
    </section>
</template>
