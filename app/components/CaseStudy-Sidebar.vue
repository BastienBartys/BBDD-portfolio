<script setup lang="ts">
// A visual viewport this much shorter than the layout viewport means the on-screen keyboard is open.
const KEYBOARD_THRESHOLD = 120;

const { expanded } = provideCaseStudyChatLayout();

const root = ref<HTMLElement | null>(null);
const layer = ref<HTMLElement | null>(null);
const placeholderHeight = ref<number | null>(null);
const layerRect = ref<{ top: number; height: number } | null>(null);
let keyboardSeen = false;

// `fixed inset-0` would sit behind the keyboard on iOS (the layout viewport doesn't shrink),
// so the layer follows the visual viewport instead.
function updateLayerRect() {
  const viewport = window.visualViewport;
  const height = viewport?.height ?? window.innerHeight;
  layerRect.value = { top: viewport?.offsetTop ?? 0, height };

  const keyboardOpen = window.innerHeight - height > KEYBOARD_THRESHOLD;
  if (keyboardOpen) {
    keyboardSeen = true;
  } else if (keyboardSeen) {
    // Android can hide the keyboard (back gesture) while keeping the textfield focused.
    (document.activeElement as HTMLElement | null)?.blur();
  }
}

// iOS still scrolls the page under `overflow: hidden`, so block drags outside a scrollable area.
function onTouchMove(event: TouchEvent) {
  const scroller = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-chat-scroll]");
  if (scroller && scroller.scrollHeight > scroller.clientHeight) return;
  event.preventDefault();
}

// Only lock `html`: body is viewport-tall here, so hiding its overflow would clip the page and reset scroll.
function setPageLocked(locked: boolean) {
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

function open() {
  // Runs before the layer leaves the flow, so the placeholder keeps the page from jumping.
  placeholderHeight.value = root.value?.offsetHeight ?? null;
  keyboardSeen = false;
  updateLayerRect();
  setPageLocked(true);
  window.visualViewport?.addEventListener("resize", updateLayerRect);
  window.visualViewport?.addEventListener("scroll", updateLayerRect);
  // Chrome's bottom address bar collapses above the keyboard without a visualViewport resize.
  window.addEventListener("resize", updateLayerRect);
  nextTick(() => layer.value?.addEventListener("touchmove", onTouchMove, { passive: false }));
}

function close() {
  window.visualViewport?.removeEventListener("resize", updateLayerRect);
  window.visualViewport?.removeEventListener("scroll", updateLayerRect);
  window.removeEventListener("resize", updateLayerRect);
  layer.value?.removeEventListener("touchmove", onTouchMove);
  setPageLocked(false);
  placeholderHeight.value = null;
  layerRect.value = null;
}

watch(expanded, (value) => (value ? open() : close()));

onUnmounted(close);

const rootStyle = computed(() => {
  if (!expanded.value || !placeholderHeight.value) return undefined;
  return { height: `${placeholderHeight.value}px` };
});

const layerStyle = computed(() => {
  if (!expanded.value || !layerRect.value) return undefined;
  return { top: `${layerRect.value.top}px`, height: `${layerRect.value.height}px` };
});
</script>

<template>
  <div ref="root" class="col-span-2 flex flex-col shadow-child h-full" :style="rootStyle">
    <div
      ref="layer"
      class="flex flex-col grow"
      :class="expanded ? 'chat-layer fixed inset-x-0 z-50 bg-bg overflow-hidden overscroll-none' : ''"
      :style="layerStyle"
    >
      <slot />
    </div>
  </div>
</template>

<style scoped>
.chat-layer {
  animation: chat-layer-in 0.15s ease-out both;
}

@keyframes chat-layer-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .chat-layer {
    animation: none;
  }
}
</style>
