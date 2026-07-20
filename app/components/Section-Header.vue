<script setup lang="ts">

import { onMounted, onUnmounted } from 'vue'

const isTypingInField = (target: EventTarget | null) => {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

const handleKeydown = (e: KeyboardEvent) => {
  if (isTypingInField(e.target)) return

  const btn = document.getElementById('contact-me-header')
  if (e.key === 'Enter' && btn) {
    const rect = btn.getBoundingClientRect()
    const isVisible = rect.top >= 0 && rect.bottom <= window.innerHeight
    if (isVisible) {
      e.preventDefault()
      ;(btn as HTMLAnchorElement).click()
    }
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))

</script>

<template>
    <div class="box-parent flex">
        <!-- Logo div -->
          <NuxtLink to="/" class="box-child-md flex flex-none w-fit justify-start items-center">
            <img src="/icons/logo.svg" class="size-[24px] opacity-75 hover:opacity-100"/>
            <p class="text-[18px] leading-[24px] text-black/75">BARTYS B.</p>
            <p class="label-sm select-none text-black/25">|</p>
            <p class="body-sm text-black/75">Product designer</p>
          </NuxtLink>
        <!-- Contact div -->
        <div class="flex w-full items-center align-end justify-end px-3 gap-2">
          <a href="https://linkedin.com/in/bb-dd" target="_blank" rel="noopener noreferrer" class="flex p-2 aspect-square resize-none opacity-75 hover:opacity-100">
            <img src="/icons/linkedin.svg" class="size-[20px] resize-none"/>
          </a>
          <a href="mailto:bastienbartys@gmail.com" target="_blank" rel="noopener noreferrer" class="hidden opacity-75 md:flex p-2 hover:opacity-100">
            <img src="/icons/email.svg" class="size-[20px]"/>
          </a>
          <a id="contact-me-header" href="mailto:bastienbartys@gmail.com" target="_blank" rel="noopener noreferrer">
            <item-button></item-button>
          </a>
        </div>
    </div>
</template>