<script setup lang="ts">
import gsap from 'gsap'

const LINK_SELECTOR = 'a, .link-sm, button, [role=button]'
// Text fields keep the native caret (see main.css), so the dot hides over them.
const TEXT_FIELD_SELECTOR = 'textarea, input'

const cursor = ref<HTMLElement | null>(null)
const isHovering = ref(false)
const isVisible = ref(false)

let xTo: gsap.QuickToFunc | null = null
let yTo: gsap.QuickToFunc | null = null
let onMove: ((e: MouseEvent) => void) | null = null
let onLeave: (() => void) | null = null

async function initCursor() {
  const canUseCustomCursor
    = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!canUseCustomCursor) return

  await nextTick()
  if (!cursor.value) return

  gsap.set(cursor.value, { xPercent: -50, yPercent: -50 })
  xTo = gsap.quickTo(cursor.value, 'x', { duration: 0.1, ease: 'power3.out' })
  yTo = gsap.quickTo(cursor.value, 'y', { duration: 0.1, ease: 'power3.out' })

  onMove = (e: MouseEvent) => {
    const el = document.elementFromPoint(e.clientX, e.clientY)
    isVisible.value = !el?.closest(TEXT_FIELD_SELECTOR)
    xTo?.(e.clientX)
    yTo?.(e.clientY)
    isHovering.value = !!el?.closest(LINK_SELECTOR)
  }

  onLeave = () => {
    isVisible.value = false
  }

  document.addEventListener('mousemove', onMove, { passive: true })
  document.documentElement.addEventListener('mouseleave', onLeave)
  document.documentElement.classList.add('custom-cursor-active')
}

onMounted(() => {
  initCursor()
})

onUnmounted(() => {
  if (onMove) document.removeEventListener('mousemove', onMove)
  if (onLeave) document.documentElement.removeEventListener('mouseleave', onLeave)
  document.documentElement.classList.remove('custom-cursor-active')
  xTo = null
  yTo = null
})
</script>

<template>
  <Teleport to="body">
    <div
      ref="cursor"
      class="custom-cursor"
      :class="{ 'custom-cursor--hover': isHovering, 'custom-cursor--hidden': !isVisible }"
      aria-hidden="true"
    />
  </Teleport>
</template>

<style scoped>
/* A small ink-green dot that opens into a soft ring over links and buttons, in the
   same hairline-and-paper language as the cards. */
.custom-cursor {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 2147483647;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #378137;
  box-shadow: 0 0 0 0 rgb(55 129 55 / 0);
  pointer-events: none;
  opacity: 1;
  transition:
    width 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    height 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.25s ease,
    box-shadow 0.25s ease,
    opacity 0.25s ease;
  will-change: transform, width, height, opacity;
}

.custom-cursor--hover {
  width: 44px;
  height: 44px;
  background: rgb(55 129 55 / 0.1);
  box-shadow: inset 0 0 0 1px rgb(55 129 55 / 0.55);
  backdrop-filter: blur(1px);
}

.custom-cursor--hidden {
  opacity: 0;
}
</style>
