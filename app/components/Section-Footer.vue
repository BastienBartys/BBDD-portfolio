<script setup lang="ts">

import { onMounted, onUnmounted } from 'vue'

const handleKeydown = (e: KeyboardEvent) => {
  const btn = document.getElementById('back-to-top')
  if (e.code === 'Space' && btn) {
    const rect = btn.getBoundingClientRect()
    const isVisible = rect.top >= 0 && rect.bottom <= window.innerHeight
    if (isVisible) {
      e.preventDefault()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))

</script>

<template>
    <div class="box-parent grid grid-cols-8 h-auto md:h-[72px]">
        <!-- logo div -->
        <div class="box-child-md flex col-span-6 justify-start items-center md:col-span-3">
          <img src="/icons/logo.svg" class="size-[24px] opacity-75 hover:opacity-100"/>
          <p class="text-[18px] leading-[24px] text-black/75">Bastien B.</p>
          <p class="body-sm select-none text-black/25">|</p>
          <p class="body-sm text-black/75">Product designer</p>
        </div>
        <!-- to top div -->
        <div class="col-span-2 flex items-center justify-center md:col-span-2">
            <a id="back-to-top" href="#top" class="flex rounded-sm gap-1 p-2 bg-button shadow-button">
                <p class="label-sm text-black/75">back to top</p>
                <p class="label-sm text-black/75">␣</p>
            </a>
        </div>
        <!-- contact div -->
        <div class="col-span-8 row-start-1 flex items-center align-end justify-center p-4 gap-2 md:col-span-3 md:row-start-auto md:justify-end">
            <a href="mailto:bastienbartys@gmail.com" target="_blank" rel="noopener noreferrer" class="link-sm">e-mail</a>
            <p class="label-sm select-none text-black/25">|</p>
            <a href="https://linkedin.com/in/bb-dd" target="_blank" rel="noopener noreferrer" class="link-sm">linkedin</a>
            <p class="label-sm select-none text-black/25">|</p>
            <a href="/cv-en.pdf" download="2026_04_cv_bartys_bastien_en.pdf" class="link-sm">download my cv</a>
        </div>
    </div>
</template>