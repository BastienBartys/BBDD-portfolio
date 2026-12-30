<script setup lang="ts">
import type { EntryTestimonial } from "../settings/testimonials";

// A testimonial card (Figma "Testimonials"): who said it (name, role and company), the
// quote, and where it comes from.
defineProps<{
  testimonial: EntryTestimonial;
}>();
</script>

<template>
  <figure data-reveal class="paper-card flex flex-col gap-4 overflow-hidden p-8">
    <figcaption class="flex flex-col">
      <span class="font-sans text-[15px] font-medium leading-[1.5] tracking-[-0.01em] text-ink">{{ testimonial.name }}</span>
      <span class="font-sans text-[13px] leading-[1.35] tracking-[-0.005em] text-ink/50">{{ testimonial.companyAndRole }}</span>
    </figcaption>
    <blockquote>
      <p class="text-pretty font-sans text-[16px] leading-[1.5] tracking-[-0.01em] text-ink/72">{{ testimonial.quote }}</p>
    </blockquote>
    <p class="font-sans text-[13px] leading-[1.35] tracking-[-0.005em] text-ink/50">{{ testimonial.origin }}</p>
  </figure>
</template>
