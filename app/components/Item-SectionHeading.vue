<script setup lang="ts">
// The heading every homepage section opens with (Figma "Selected Work" frames): a short
// rule and an eyebrow, a large serif title, and an optional aside (a note, a link)
// aligned to the bottom on wide screens. No section numbers.
defineProps<{
  eyebrow: string
  title: string
  /** id of the <h2>, for the section's aria-labelledby. */
  headingId: string
  /** "sm": a 32px title (Figma "Testimonials"); a line break in the title is kept. */
  size?: 'sm'
}>()
</script>

<template>
  <header data-reveal class="flex flex-col gap-4 px-2 md:flex-row md:items-end md:justify-between md:gap-10 md:px-0">
    <div class="flex flex-col gap-2">
      <p class="flex items-center gap-2">
        <span class="h-px w-6 bg-ink/45" aria-hidden="true" />
        <span class="font-sans text-[12px] font-medium uppercase leading-none tracking-[0.08em] text-ink/45">{{ eyebrow }}</span>
      </p>
      <h2
        :id="headingId"
        class="font-serif font-normal text-ink"
        :class="size === 'sm' ? 'whitespace-pre-line text-[32px] leading-[1.25]' : 'text-balance text-[48px] leading-none lg:text-[80px]'"
      >{{ title }}</h2>
    </div>
    <div v-if="$slots.default" class="font-sans text-[16px] leading-[1.5] tracking-[-0.01em] text-ink/72 md:shrink-0 md:text-right lg:text-[20px]">
      <slot />
    </div>
  </header>
</template>
