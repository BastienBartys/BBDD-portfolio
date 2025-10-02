<script setup lang="ts">
// No projects array needed
</script>

<template>
  <!-- Grid master frame -->
  <div class="relative flex flex-1">
    <!-- Numbers -->
    <div class="grid grid-cols-1 grid-rows-6 text-center items-center px-3 text-black/60 border-r border-neutral-500/20">
      <span>1</span>
      <span>2</span>
      <span>3</span>
      <span>4</span>
      <span>5</span>
      <span>6</span>
    </div>
    <!-- Grid -->
    <div class="flex flex-col size-full">
          <div class="grid grid-cols-4 size-full grid-rows-3 gap-2 p-2 border-b border-neutral-500/20">
            <div class="relative overflow-hidden flex bg-[#f5f5f5]/50 rounded-lg flex-col p-4 shadow-card">
              <p class="text-sm text-neutral-500 font-sans">Project · Luteria</p>
              <div class="absolute overflow-hidden aspect-video flex h-full left-[48px] top-[68px] rounded-tl-xl bg-gray-300 shadow-screen bg-[url('/images/projects/luteria/luteria-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:left-[38px] "></div>
            </div>
            <div class="relative overflow-hidden flex bg-[#f5f5f5]/50 rounded-lg flex-col shadow-card p-4">
              <p class="text-sm text-neutral-500 font-sans">Reading · The Design of Everyday Things</p>
              <Book image-url="/images/books/designeveryday.jpg"></Book>
            </div>
            <div class="relative overflow-hidden flex bg-[#f5f5f5]/50 rounded-lg p-4 col-span-2 shadow-card">
              <p class="text-sm text-neutral-500 font-sans">Project · Sève</p>
              <div class="absolute overflow-hidden aspect-video flex inset-x-[48px] top-[68px] rounded-t-xl bg-gray-300 shadow-screen bg-[url('/images/projects/sève/sève-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:inset-x-[38px]"></div>
            </div>
            <div class="relative overflow-hidden flex bg-[#f5f5f5]/50 rounded-lg p-4 col-span-2 shadow-card">
              <p class="text-sm text-neutral-500 font-sans">Project · Holoffice</p>
              <div class="absolute overflow-hidden aspect-video flex inset-x-[48px] top-[68px] rounded-t-xl bg-gray-300 shadow-screen bg-[url('/images/projects/holoffice/holoffice-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:inset-x-[38px]"></div>
            </div>
            <div class="flex rounded-lg bg-[url('/images/3dshader1.png')] bg-cover bg-center shadow-card"></div>
            <div class="relative overflow-hidden flex bg-[#f5f5f5]/50 rounded-lg flex-col p-4 shadow-card">
              <p class="text-sm text-neutral-500 font-sans">Project · Debby Drago</p>
              <div class="absolute overflow-hidden aspect-video flex h-full left-[48px] top-[68px] rounded-tl-xl bg-gray-300 shadow-screen bg-[url('/images/projects/debby/debby-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:left-[38px] "></div>
            </div>
            <div class="flex rounded-lg bg-[url('/images/3dshader2.png')] bg-cover bg-center shadow-card"></div>
            <div class="relative overflow-hidden flex bg-[#f5f5f5]/50 rounded-lg flex-col p-4 shadow-card">
              <p class="text-sm text-neutral-500 font-sans">Project · Get Star</p>
              <div class="absolute overflow-hidden aspect-video flex h-full left-[48px] top-[68px] rounded-tl-xl bg-gray-300 shadow-screen bg-[url('/images/projects/getstar/getstar-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:left-[38px] "></div>
            </div>
            <div class="relative overflow-hidden flex bg-[#f5f5f5]/50 rounded-lg flex-col p-4 shadow-card">
              <p class="text-sm text-neutral-500 font-sans">Project · ARMoni</p>
              <div class="absolute overflow-hidden aspect-video flex h-full left-[48px] top-[68px] rounded-tl-xl bg-gray-300 shadow-screen bg-[url('/images/projects/armoni/armoni-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:left-[38px] "></div>
            </div>
            <div class="relative overflow-hidden flex bg-[#f5f5f5]/50 rounded-lg flex-col shadow-card p-4">
              <p class="text-sm text-neutral-500 font-sans">Reading · Fend Shui Modern</p>
              <Book></Book>
            </div>
          </div>
          <!-- Letters -->
          <div class="grid grid-cols-8 grid-rows-1 text-center items-center px-3 text-black/60">
            <span>A</span>
            <span>B</span>
            <span>C</span>
            <span>D</span>
            <span>E</span>
            <span>F</span>
            <span>G</span>
            <span>H</span>
          </div>
        </div>
      </div>
</template>
