<script setup lang="ts">
import type { EntryTestimonial } from "../settings/testimonials";

const props = defineProps<{
  testimonial: EntryTestimonial;
}>();

// "Julia S." → "JS", for the monogram.
const initials = computed(() =>
  props.testimonial.name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase(),
);
</script>

<template>
    <figure data-reveal class="paper-card flex h-full flex-col justify-between gap-10 overflow-hidden p-6 lg:p-8">

        <blockquote class="relative">
            <p class="font-serif text-[23px] italic leading-[1.22] tracking-[-0.012em] text-ink/85 text-pretty lg:text-[26px]">
                {{ testimonial.quote }}
            </p>
        </blockquote>

        <figcaption class="hairline-t flex items-center gap-3 pt-5">
            <span
                class="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft font-sans text-[13px] font-medium tracking-[0.02em] text-accent"
                aria-hidden="true"
            >{{ initials }}</span>
            <span class="flex min-w-0 flex-col gap-0.5">
                <span class="font-sans text-[15px] font-medium tracking-[-0.01em] text-ink">{{ testimonial.name }}</span>
                <span class="text-meta">{{ testimonial.companyAndRole }} · {{ testimonial.origin }}</span>
            </span>
        </figcaption>
    </figure>
</template>
