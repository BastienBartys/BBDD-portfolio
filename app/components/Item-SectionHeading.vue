<script setup lang="ts">
// The heading every homepage section opens with: a numbered eyebrow, a large serif
// title, and an optional aside (a link, a short note) aligned to the baseline.
defineProps<{
  /** Two-digit section number, e.g. "01". */
  index: string
  eyebrow: string
  title: string
  /** id of the <h2>, for the section's aria-labelledby. */
  headingId: string
}>()
</script>

<template>
  <header data-reveal class="flex flex-col gap-5 px-1 sm:px-2 md:flex-row md:items-end md:justify-between md:gap-10">
    <div class="flex flex-col gap-4">
      <p class="flex items-center gap-3">
        <span class="index-numeral text-[18px]">{{ index }}</span>
        <span class="h-px w-8 bg-hairline-strong" aria-hidden="true" />
        <span class="eyebrow">{{ eyebrow }}</span>
      </p>
      <h2 :id="headingId" class="display-xl max-w-[14ch] text-balance">{{ title }}</h2>
    </div>
    <div v-if="$slots.default" class="md:max-w-[340px] md:pb-2">
      <slot />
    </div>
  </header>
</template>
