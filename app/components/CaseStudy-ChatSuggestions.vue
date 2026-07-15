<script setup lang="ts">
import gsap from "gsap";

const props = defineProps<{
  suggestions: string[];
  loading?: boolean;
  disabled?: boolean;
}>();

const emit = defineEmits<{
  select: [text: string];
}>();

const root = ref<HTMLElement | null>(null);
let animationCtx: gsap.Context | null = null;

function animateIn() {
  if (!root.value || props.loading || !props.suggestions.length) return;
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
  <div ref="root" class="flex flex-col gap-2 pt-2">
    <p class="label-sm text-black/50">
      {{ $t("case_study_chat.follow_up") }}
    </p>

    <template v-if="loading">
      <div
        v-for="index in 3"
        :key="index"
        class="flex items-center gap-2 py-1 body-sm text-black/30"
      >
        <span class="shrink-0">↳</span>
        <span class="h-3 flex-1 rounded bg-black/5 animate-pulse" />
      </div>
    </template>

    <template v-else>
      <button
        v-for="suggestion in suggestions"
        :key="suggestion"
        type="button"
        class="suggestion-item flex w-full items-start gap-2 py-1 text-left body-sm text-black/75 hover:text-black transition-colors disabled:opacity-50"
        :disabled="disabled"
        @click="emit('select', suggestion)"
      >
        <span class="text-black/40 shrink-0">↳</span>
        <span>{{ suggestion }}</span>
      </button>
    </template>
  </div>
</template>

<style scoped>
@media (prefers-reduced-motion: reduce) {
  .suggestion-item {
    opacity: 1 !important;
    transform: none !important;
  }
}
</style>
