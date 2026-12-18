<script setup lang="ts">
import gsap from "gsap";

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

const SHARED_SELECTOR = "[data-shared]";

type SharedSnapshot = {
  rect: DOMRect;
};

let moveGeneration = 0;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function captureShared() {
  if (!root.value || prefersReducedMotion()) return null;
  const snapshots = new Map<string, SharedSnapshot>();
  root.value.querySelectorAll<HTMLElement>(SHARED_SELECTOR).forEach((el) => {
    const id = el.dataset.shared;
    if (!id) return;
    snapshots.set(id, { rect: el.getBoundingClientRect() });
  });
  return snapshots.size ? snapshots : null;
}

// Applied in the same frame as the new layout, so the shared pieces never appear at their
// destination and then jump.
function playSharedMove(before: Map<string, SharedSnapshot>) {
  if (!root.value) return;
  const generation = ++moveGeneration;
  const panel = root.value.querySelector<HTMLElement>("[data-info-panel]");
  // The panel sits under the chat. Lift it so the title can cross that boundary while it moves.
  if (panel) panel.style.zIndex = "30";

  const releasePanel = () => {
    if (generation !== moveGeneration) return;
    if (panel) panel.style.zIndex = "";
  };

  let pending = 0;

  root.value.querySelectorAll<HTMLElement>(SHARED_SELECTOR).forEach((el) => {
    const id = el.dataset.shared;
    const previous = id ? before.get(id) : undefined;
    if (!previous) return;

    const next = el.getBoundingClientRect();
    const dx = previous.rect.left - next.left;
    const dy = previous.rect.top - next.top;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;

    pending += 1;
    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { x: dx, y: dy },
      {
        x: 0,
        y: 0,
        duration: 0.45,
        ease: "power2.inOut",
        overwrite: "auto",
        onComplete: () => {
          if (generation !== moveGeneration) return;
          gsap.set(el, { clearProps: "transform" });
          pending -= 1;
          if (pending === 0) releasePanel();
        },
      },
    );
  });

  if (pending === 0) releasePanel();
}

// `sync` so positions are read before Vue patches the DOM for the new mode.
watch(
  expanded,
  (value) => {
    const before = captureShared();
    if (value) open();
    else close();
    if (before) nextTick(() => playSharedMove(before));
  },
  { flush: "sync" },
);

onUnmounted(() => {
  moveGeneration += 1;
  close();
});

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
  <aside
    ref="root"
    aria-label="Project details and chat"
    class="flex min-w-0 flex-col h-full"
    :style="rootStyle"
  >
    <div
      ref="layer"
      class="flex flex-col grow gap-4 sm:gap-6"
      :class="expanded ? 'chat-layer fixed inset-x-0 z-50 overflow-hidden overscroll-none p-2 !gap-2' : ''"
      :style="layerStyle"
    >
      <slot />
    </div>
  </aside>
</template>

<style scoped>
/* Mobile focused mode: the cards float on the canvas instead of a flat gray sheet. */
.chat-layer {
  background: var(--cs-canvas, #F4F3EF);
}
</style>
