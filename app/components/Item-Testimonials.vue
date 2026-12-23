<script setup lang="ts">
import type { EntryTestimonial } from "../settings/testimonials";

// A testimonial in the project cards' language (Figma "Selected Work" and "Personal
// Work"): company and origin on top, the quote in the serif, then who said it under a
// hairline.
const props = defineProps<{
  testimonial: EntryTestimonial;
}>();

// "Co-founder @SEVE" → role "Co-founder", company "SEVE".
const role = computed(() => props.testimonial.companyAndRole.split("@")[0]?.trim() ?? "");
const company = computed(() => props.testimonial.companyAndRole.split("@")[1]?.trim() ?? "");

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
  <figure data-reveal class="paper-card-raised flex h-full flex-col overflow-hidden border border-hairline-strong">
    <div class="flex flex-1 flex-col gap-4 p-8">
      <div class="flex items-start justify-between gap-4 font-sans text-[12px] uppercase leading-none tracking-[0.08em]">
        <p class="font-medium text-accent/75">{{ company }}</p>
        <p class="text-ink/45">{{ testimonial.origin }}</p>
      </div>
      <blockquote>
        <p class="text-pretty font-serif text-[28px] font-normal leading-[1.25] text-ink lg:text-[32px]">{{ testimonial.quote }}</p>
      </blockquote>
    </div>

    <figcaption class="flex items-center gap-3 border-t border-hairline-strong px-8 py-6">
      <span
        class="grid size-11 shrink-0 place-items-center rounded-full bg-accent-soft font-sans text-[13px] font-medium tracking-[0.02em] text-accent"
        aria-hidden="true"
      >{{ initials }}</span>
      <span class="flex min-w-0 flex-col gap-1">
        <span class="font-sans text-[16px] font-medium leading-[1.25] tracking-[-0.01em] text-ink">{{ testimonial.name }}</span>
        <span class="font-sans text-[15px] leading-[1.25] tracking-[-0.01em] text-ink/72 lg:text-[16px]">{{ role }}</span>
      </span>
    </figcaption>
  </figure>
</template>
