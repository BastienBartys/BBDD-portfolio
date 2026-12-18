<!-- Placeholder for a case study whose write-up and media aren't ready yet (issue #18). -->
<script setup lang="ts">
defineProps<{
  company: string;
  imageSrc?: string;
  imageAlt?: string;
}>();

// The chat textfield lives in CaseStudy-Chat.vue. Focusing it also opens the mobile focused mode.
function askClone() {
  document.getElementById("case-study-chat-input")?.focus();
}
</script>

<template>
  <section class="cs-card soon-card flex flex-col gap-6 p-3 sm:p-4" aria-labelledby="coming-soon-title">
    <div class="soon-media">
      <img
        v-if="imageSrc"
        :src="imageSrc"
        :alt="imageAlt ?? ''"
        class="soon-image aspect-video w-full object-cover"
      />
      <div v-else class="soon-paper aspect-video w-full" aria-hidden="true" />
      <span class="soon-stamp">
        <span class="soon-stamp-dot" aria-hidden="true" />
        In progress
      </span>
    </div>

    <div class="flex flex-col items-start gap-4 px-3 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-8 sm:px-5 sm:pb-6">
      <div class="flex max-w-[440px] flex-col gap-2">
        <p class="cs-eyebrow">{{ company }}</p>
        <h2 id="coming-soon-title" class="soon-title">Case study coming soon</h2>
        <p class="soon-text">The full write-up is on its way. In the meantime, ask my clone about this project.</p>
      </div>
      <button type="button" class="soon-cta" @click="askClone">
        Ask my clone
        <span aria-hidden="true">→</span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.soon-media {
  position: relative;
  overflow: hidden;
  border-radius: 3px;
  background: #EDECE7;
  box-shadow: 0 0 0 0.5px var(--cs-line, #E6E5E0);
}

.soon-image {
  display: block;
  filter: saturate(0.55) contrast(0.96);
  opacity: 0.85;
}

/* Fades the thumbnail into the paper so it reads as a draft, not as the final media. */
.soon-media::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(180deg, rgba(252, 252, 251, 0) 45%, rgba(252, 252, 251, 0.75) 100%),
    radial-gradient(rgba(0, 0, 0, 0.07) 1px, transparent 1px) 0 0 / 14px 14px;
}

.soon-paper {
  background: linear-gradient(180deg, #F6F5F1 0%, #EEEDE8 100%);
}

.soon-stamp {
  position: absolute;
  top: 12px;
  left: 12px;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--cs-ink-2, rgba(0, 0, 0, 0.72));
  background: rgba(252, 252, 251, 0.92);
  box-shadow: 0 0 0 0.5px var(--cs-line-strong, #D9D8D2), 0 4px 10px -6px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(6px);
}

.soon-stamp-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: #D39A2C;
  box-shadow: 0 0 0 3px rgba(211, 154, 44, 0.18);
}

.soon-title {
  font-family: "Instrument Serif", serif;
  font-size: 31px;
  line-height: 36px;
  font-weight: 400;
  color: var(--cs-ink, #141414);
}

.soon-text {
  font-size: 15px;
  line-height: 24px;
  color: var(--cs-ink-2, rgba(0, 0, 0, 0.72));
  text-wrap: pretty;
}

.soon-cta {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0 16px;
  border-radius: 999px;
  font-size: 14px;
  line-height: 16px;
  color: #FFFFFF;
  background: linear-gradient(180deg, #3F8F3F 0%, #2F722F 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 4px 12px -6px rgba(55, 129, 55, 0.6);
  transition: transform 0.2s ease;
}

.soon-cta:hover {
  transform: translateY(-1px);
}

@media (prefers-reduced-motion: reduce) {
  .soon-cta {
    transition: none;
  }

  .soon-cta:hover {
    transform: none;
  }
}
</style>
