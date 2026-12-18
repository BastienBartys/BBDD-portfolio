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
  <footer id="contact" aria-labelledby="contact-title" class="w-full">
    <div class="paper-card-raised flex flex-col gap-12 p-6 sm:p-10 lg:gap-16 lg:p-14">
      <!-- Contact -->
      <div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div class="flex flex-col gap-4">
          <p class="eyebrow">Contact</p>
          <h2 id="contact-title" class="display-xl max-w-[12ch] text-balance">
            Let’s build something <span class="italic text-accent">that matters.</span>
          </h2>
        </div>
        <ul class="flex flex-wrap gap-2.5">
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
      </div>

      <!-- Signature row -->
      <div class="hairline-t flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <NuxtLink to="/" class="group flex min-h-11 items-center gap-3 self-start rounded-full pr-2 sm:self-auto">
          <span class="grid size-9 place-items-center rounded-full bg-paper card-hairline">
            <img src="/icons/logo.svg" alt="" width="20" height="20" class="size-5 opacity-75 transition-opacity group-hover:opacity-100" />
          </span>
          <span class="font-serif text-[19px] leading-none text-ink">BARTYS Bastien</span>
          <span class="h-4 w-px bg-hairline-strong" aria-hidden="true" />
          <span class="font-sans text-[14px] text-ink/55">Product Owner</span>
        </NuxtLink>

        <div class="flex items-center justify-between gap-4 sm:justify-end">
          <p class="text-meta">© {{ year }}</p>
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
      </div>
    </div>
  </footer>
</template>
