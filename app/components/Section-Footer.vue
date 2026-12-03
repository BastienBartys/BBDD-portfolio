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
    <div class="grid grid-cols-8 h-auto w-full">
        <!-- logo div -->
      <div class="col-span-6 md:col-span-3">
        <NuxtLink to="/" class="box-child-md flex justify-start items-center">
          <img src="/icons/logo.svg" class="size-[24px] opacity-75 hover:opacity-100"/>
          <p class="text-[18px] leading-[24px] text-black/75">BARTYS Bastien</p>
          <p class="hidden md:block body-sm select-none text-black/25">|</p>
          <p class="hidden md:block body-sm text-black/75">Product Owner</p>
        </NuxtLink>
      </div>

        <!-- to top div -->
        <div class="col-span-2 flex items-center justify-center md:col-span-2">
            <button
              id="back-to-top"
              type="button"
              class="flex rounded-sm gap-1 p-2 bg-button shadow-button"
              @click="scrollToTop"
            >
                <p class="label-sm text-black/75">back to top</p>
                <p class="hidden md:block label-sm text-black/75" aria-hidden="true">␣</p>
            </button>
        </div>
        <!-- contact div -->
        <div class="col-span-8 row-start-1 flex items-center align-end justify-center p-4 gap-2 md:col-span-3 md:row-start-auto md:justify-end">
            <a href="mailto:bastienbartys@gmail.com" target="_blank" rel="noopener noreferrer" class="link-sm">e-mail</a>
            <p class="label-sm select-none text-black/25">|</p>
            <a href="https://linkedin.com/in/bb-dd" target="_blank" rel="noopener noreferrer" class="link-sm">linkedin</a>
            <p class="label-sm select-none text-black/25">|</p>
            <a href="/CV-BARTYS-BASTIEN-fr.pdf" download="CV-BARTYS-BASTIEN.pdf" class="link-sm">download my cv</a>
        </div>
    </div>
</template>