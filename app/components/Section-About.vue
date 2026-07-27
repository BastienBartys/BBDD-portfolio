<script setup lang="ts">

import { onMounted, onUnmounted } from 'vue'

const isTypingInField = (target: EventTarget | null) => {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

const handleKeydown = (e: KeyboardEvent) => {
  if (isTypingInField(e.target)) return

  const btn = document.getElementById('contact-me-about')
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
    <div class="flex flex-col">
        <div class="flex px-8 py-4 md:gap-4">
           <p class="flex-1 link-sm text-center md:flex-none">About</p>
           <p class="flex-1 link-sm text-center md:flex-none">Resume</p>
           <p class="flex-1 link-sm text-center md:flex-none">Books</p>
           <p class="flex-1 link-sm text-center md:flex-none">Chess</p>
        </div>
        <div class="box-parent flex flex-col md:grid md:grid-cols-8 md:grid-rows-[1fr_auto] md:min-h-[440px] md:h-[65vh]">
            <div class="flex h-[160px] shadow-child md:col-span-1 md:flex-col md:h-auto">
            <img src="/images/alt.jpg" alt="" class="h-full w-full min-h-0 object-cover shadow-child"/>
            <img src="/images/alt.jpg" alt="" class="h-full w-full min-h-0 object-cover shadow-child"/>
        </div>
        <div class="col-span-6 flex flex-col w-full h-full p-8 gap-8 items-center justify-center shadow-child">
            <div class="flex flex-col w-full items-center gap-1">
                <h2 class="italic text-black/100 text-center">“Life is such as our thoughts make it.”</h2>
                <p class="label-sm text-black/50">Marcus Aurelius</p>
            </div>
            <p class="body-md text-black/75 text-center">This is the principle I apply to my work by structuring my thinking process.<br>I always start with the problem and what actually matters for the business.<br>Then I translate strategy into product decisions — features, flows and priorities.</p>
            <p class="body-md font-medium text-[#378137] text-center">My goal is to ship work that is valuable for both users and business.</p>
            <div class="flex flex-col gap-8 p-none w-full md:flex-row md:items-center md:justify-center">
                <div class="flex flex-col gap-1">
                    <p class="label-sm text-black/50">Studied</p>
                    <div class="flex gap-2 items-center">
                        <p class="body-md text-black/75">e-artsup</p>
                        <p class="body-sm text-black/25">|</p>
                        <p class="body-md text-black/75">HEC</p>
                    </div>
                </div>
                <div class="flex flex-col gap-1">
                    <p class="label-sm text-black/50">Worked</p>
                    <div class="flex gap-2 items-center">
                        <p class="body-md text-black/75">Holoffice</p>
                        <p class="body-sm text-black/25">|</p>
                        <p class="body-md text-black/75">Station F</p>
                        <p class="body-sm text-black/25">|</p>
                        <p class="body-md text-black/75">Freelance</p>
                    </div>
                </div>
                <div class="flex flex-col gap-1">
                    <p class="label-sm text-black/50">Currently</p>
                    <div class="flex gap-1 items-center">
                        <p class="body-md text-black">Open to product design roles</p>
                    </div>
                </div>
            </div>
        </div>
        <div class="flex h-[160px] shadow-child md:col-span-1 md:flex-col md:h-auto">
            <img src="/images/alt.jpg" alt="" class="h-full w-full min-h-0 object-cover shadow-child"/>
            <img src="/images/alt.jpg" alt="" class="h-full w-full min-h-0 object-cover shadow-child"/>
        </div>
        <div class="hidden col-span-8 box-child-lg items-center justify-center shadow-child md:flex">
            <p class="body-md text-black/75">If you’re working on a product where business and design need to align,</p>
            <a id="contact-me-about" href="mailto:bastienbartys@gmail.com" target="_blank" rel="noopener noreferrer">
              <item-button></item-button>
            </a>
        </div>
    </div> 
</div>
</template>
