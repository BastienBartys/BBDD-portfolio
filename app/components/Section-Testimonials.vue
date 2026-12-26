<script setup lang="ts">
import { testimonials } from "../settings/testimonials";

// Testimonials (Figma frame): a small heading, then three cards on four columns each
// that step up to the right (the last ones rise beside the heading), and the LinkedIn
// link under the last card. Stacked on phones and tablets.
const shownTestimonials = testimonials.slice(0, 3);
const steps = ["", "lg:-translate-y-10", "lg:-translate-y-20"];
</script>

<template>
    <section id="testimonials" aria-labelledby="testimonials-title" class="flex flex-col gap-8">
        <ItemSectionHeading
            eyebrow="Testimonials"
            :title="'Words From Colleagues\n& Freelance Clients'"
            heading-id="testimonials-title"
            size="sm"
        />

        <div class="relative flex flex-col gap-8">
            <ul class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start lg:gap-x-8">
                <li v-for="(testimonial, index) in shownTestimonials" :key="testimonial.name" class="lg:col-span-4" :class="steps[index]">
                    <ItemTestimonials :testimonial="testimonial" />
                </li>
            </ul>

            <a
                href="https://www.linkedin.com/in/bb-dd/details/recommendations/"
                target="_blank"
                rel="noopener noreferrer"
                class="group btn btn-paper self-start lg:absolute lg:bottom-0 lg:right-0"
            >View reviews on LinkedIn <span class="arrow-nudge" aria-hidden="true">↗</span></a>
        </div>
    </section>
</template>
