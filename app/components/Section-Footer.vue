<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { isControlFocused, isScrolledToBottom, shouldSpaceScrollToTop } from '~/utils/backToTop'

// Space at the very bottom of the page goes back to the top (see utils/backToTop.ts
// for when it stays out of the way).

// Remember which element got focus from a mouse click or tap, so Space doesn't count it.
let lastInputWasPointer = false
let pointerFocused: EventTarget | null = null

function onPointerDown() {
  lastInputWasPointer = true
}

function onFocusIn(event: FocusEvent) {
  pointerFocused = lastInputWasPointer ? event.target : null
}

function onKeydown(event: KeyboardEvent) {
  // Runs before the browser moves focus for Tab, so the next focusin counts as keyboard.
  lastInputWasPointer = false

  const root = document.scrollingElement ?? document.documentElement
  const go = shouldSpaceScrollToTop({
    code: event.code,
    altKey: event.altKey,
    ctrlKey: event.ctrlKey,
    metaKey: event.metaKey,
    shiftKey: event.shiftKey,
    defaultPrevented: event.defaultPrevented,
    controlFocused: isControlFocused(document.activeElement as HTMLElement | null, document.body, pointerFocused),
    atBottom: isScrolledToBottom(root.scrollTop, window.innerHeight, root.scrollHeight),
  })
  if (!go) return

  event.preventDefault()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('pointerdown', onPointerDown, { capture: true, passive: true })
  window.addEventListener('focusin', onFocusIn)
  window.addEventListener('keydown', onKeydown)
})
onUnmounted(() => {
  window.removeEventListener('pointerdown', onPointerDown, { capture: true })
  window.removeEventListener('focusin', onFocusIn)
  window.removeEventListener('keydown', onKeydown)
})

const year = new Date().getFullYear()

function scrollToTop(event: Event) {
  const target = event.currentTarget as HTMLElement | null
  const scrollContainer = target?.closest('[data-scroll-container="true"]') as HTMLElement | null

  if (scrollContainer) {
    scrollContainer.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <!-- Figma footer frame: the section heading and "back to top" above a full-width
       hairline, then the contact links and the company line. -->
  <footer id="contact" aria-labelledby="contact-title" class="w-full">
    <div class="paper-card-raised overflow-hidden">
      <div class="flex flex-wrap items-start justify-between gap-6 p-6 sm:p-8">
        <!-- Same type as <ItemSectionHeading>, without its outside-a-card padding. -->
        <div class="flex flex-col gap-2">
          <p class="flex items-center gap-2">
            <span class="h-px w-6 bg-ink/45" aria-hidden="true" />
            <span class="font-sans text-[12px] font-medium uppercase leading-none tracking-[0.08em] text-ink/45">Contact</span>
          </p>
          <h2 id="contact-title" class="text-balance font-serif text-[32px] font-normal leading-[1.25] text-ink">
            Let’s Build Something that Matters.
          </h2>
        </div>
        <button
          id="back-to-top"
          type="button"
          class="btn btn-paper"
          @click="scrollToTop"
        >
          back to top
          <span class="keycap hidden md:inline-flex" aria-hidden="true">␣</span>
        </button>
      </div>

      <div class="hairline-t flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <ul class="flex flex-wrap gap-2.5 sm:gap-4">
          <li>
            <a href="mailto:bastienbartys@gmail.com" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              <img src="/icons/email.svg" alt="" width="16" height="16" class="size-4 invert" />
              e-mail
            </a>
          </li>
          <li>
            <a href="https://linkedin.com/in/bb-dd" target="_blank" rel="noopener noreferrer" class="btn btn-paper">
              <img src="/icons/linkedin.svg" alt="" width="16" height="16" class="size-4 opacity-70" />
              linkedin
            </a>
          </li>
          <li>
            <a href="https://github.com/BastienBartys" target="_blank" rel="noopener noreferrer" class="btn btn-paper">
              <img src="/icons/github.svg" alt="" width="16" height="16" class="size-4 opacity-70" />
              github
            </a>
          </li>
          <li>
            <a href="/CV-BARTYS-BASTIEN-fr.pdf" download="CV-BARTYS-BASTIEN.pdf" class="btn btn-paper">
              <img src="/icons/cv.svg" alt="" width="16" height="16" class="size-4 opacity-70" />
              download my cv
            </a>
          </li>
        </ul>
        <p class="text-meta">SASU BB-DD (953-362-720) · © {{ year }}</p>
      </div>
    </div>
  </footer>
</template>
