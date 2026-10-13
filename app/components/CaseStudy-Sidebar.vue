<script setup lang="ts">
// Height of the sticky SectionSeparators above and below the sidebar.
const SEPARATOR_HEIGHT = 32;

const { expanded } = provideCaseStudyChatLayout();

const root = ref<HTMLElement | null>(null);
const sidebarHeight = ref<number | null>(null);

// Fit the sidebar in the visual viewport so it stays above the on-screen keyboard
// (iOS keeps 100dvh unchanged when the keyboard opens).
function measureViewport() {
  const viewport = window.visualViewport;
  const viewportHeight = viewport?.height ?? window.innerHeight;

  // The bottom separator sticks to the layout viewport; only reserve the part of it that is visible
  // (when the keyboard pushes the visual viewport up, the separator is hidden behind the keyboard).
  const visualBottom = (viewport?.offsetTop ?? 0) + viewportHeight;
  const separatorTop = window.innerHeight - SEPARATOR_HEIGHT;
  const bottomReserve = Math.min(SEPARATOR_HEIGHT, Math.max(0, visualBottom - separatorTop));

  sidebarHeight.value = viewportHeight - SEPARATOR_HEIGHT - bottomReserve;
}

function revealSidebar() {
  root.value?.scrollIntoView({ block: "start" });
}

function onViewportResize() {
  measureViewport();
  revealSidebar();
}

function stopListening() {
  window.visualViewport?.removeEventListener("resize", onViewportResize);
}

watch(expanded, (value) => {
  if (value) {
    measureViewport();
    window.visualViewport?.addEventListener("resize", onViewportResize);
    nextTick(revealSidebar);
  } else {
    stopListening();
    sidebarHeight.value = null;
  }
});

onUnmounted(stopListening);

const expandedStyle = computed(() => {
  if (!expanded.value || !sidebarHeight.value) return undefined;
  return { height: `${sidebarHeight.value}px` };
});
</script>

<template>
  <div
    ref="root"
    class="col-span-2 flex flex-col shadow-child h-full scroll-mt-8"
    :class="expanded ? 'overflow-hidden' : ''"
    :style="expandedStyle"
  >
    <slot />
  </div>
</template>
