<script setup lang="ts">
import gsap from "gsap";

const props = defineProps<{
  suggestions: string[];
  loading?: boolean;
  disabled?: boolean;
  skipEnter?: boolean;
}>();

const emit = defineEmits<{
  select: [text: string];
}>();

const root = ref<HTMLElement | null>(null);
let animationCtx: gsap.Context | null = null;

function animateIn() {
  if (!root.value || props.loading || props.skipEnter || !props.suggestions.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  animationCtx?.revert();

  const items = root.value.querySelectorAll<HTMLElement>(".suggestion-item");
  if (!items.length) return;

  animationCtx = gsap.context(() => {
    gsap.fromTo(
      items,
      { opacity: 0, y: 10, x: -6 },
      {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.45,
        stagger: 0.1,
        ease: "power2.out",
      },
    );
  }, root.value);
}

watch(
  () => [props.suggestions, props.loading] as const,
  ([suggestions, loading]) => {
    if (!loading && suggestions.length) {
      nextTick(animateIn);
    }
  },
  { flush: "post", immediate: true },
);

onUnmounted(() => {
  animationCtx?.revert();
});
</script>

<template>
  <div ref="root" class="flex flex-col gap-2" :aria-busy="loading || undefined">
    <p class="sugg-label">
      Continue the conversation
    </p>

    <div v-if="loading" class="flex flex-col items-start gap-2" aria-hidden="true">
      <span
        v-for="index in 3"
        :key="index"
        class="sugg-skeleton animate-pulse"
        :style="{ width: `${[78, 62, 70][index - 1]}%` }"
      />
    </div>

    <ul v-else class="flex flex-col items-start gap-2">
      <li v-for="suggestion in suggestions" :key="suggestion" class="suggestion-item max-w-full">
        <button
          type="button"
          class="sugg-chip"
          :disabled="disabled"
          @mousedown.prevent
          @click="emit('select', suggestion)"
        >
          <span aria-hidden="true" class="sugg-arrow">↳</span>
          <span>{{ suggestion }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.sugg-label {
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--cs-ink-3, rgba(0, 0, 0, 0.6));
}

.sugg-skeleton {
  display: block;
  height: 32px;
  border-radius: 14px;
  background: #EFEEE9;
  box-shadow: inset 0 0 0 0.5px var(--cs-line, #E6E5E0);
}

.sugg-chip {
  display: inline-flex;
  align-items: flex-start;
  gap: 8px;
  max-width: 100%;
  padding: 7px 12px;
  border-radius: 14px;
  text-align: left;
  font-size: 13px;
  line-height: 18px;
  color: var(--cs-ink-2, rgba(0, 0, 0, 0.72));
  background: #FFFFFF;
  box-shadow: 0 0 0 0.5px var(--cs-line-strong, #D9D8D2), 0 1px 2px rgba(0, 0, 0, 0.04);
  transition: color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;
}

.sugg-chip:hover:not(:disabled) {
  color: var(--cs-ink, #141414);
  box-shadow: 0 0 0 1px rgba(55, 129, 55, 0.45), 0 4px 10px -6px rgba(55, 129, 55, 0.4);
  transform: translateY(-1px);
}

.sugg-chip:disabled {
  opacity: 0.45;
}

.sugg-arrow {
  color: var(--cs-green, #378137);
}

@media (prefers-reduced-motion: reduce) {
  .suggestion-item {
    opacity: 1 !important;
    transform: none !important;
  }

  .sugg-chip {
    transition: none;
  }

  .sugg-chip:hover:not(:disabled) {
    transform: none;
  }
}
</style>
