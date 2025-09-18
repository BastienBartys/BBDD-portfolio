<script setup lang="ts">
// No projects array needed
</script>

<template>
  <!-- Grid master frame -->
  <div class="relative flex flex-1 inset-0">
    <div class="p-4 w-full h-full flex">
      <div class="flex w-full border border-neutral-500/20">
        <!-- Numbers -->
        <div
          class="grid grid-cols-1 grid-rows-6 text-center items-center px-3 text-black/60 border-r border-neutral-500/20"
        >
          <span>1</span>
          <span>2</span>
          <span>3</span>
          <span>4</span>
          <span>5</span>
          <span>6</span>
        </div>
        <!-- Grid -->
        <div class="flex flex-col w-full">
          <div class="grid grid-cols-4 grid-rows-3 gap-2 size-full p-1 border-b border-neutral-500/20">
            <div class="flex bg-[#f5f5f5]/50 rounded-lg flex-col p-4 relative overflow-hidden">
              <p class="text-sm text-neutral-500 font-sans">Project 1</p>
              <div
                class="absolute overflow-hidden aspect-video flex h-full left-[38px] top-[68px] rounded-tl-xl bg-gray-300 shadow-screen"
              >
                <img
                  src="https://picsum.photos/1920/1080"
                  alt="Project 1 Thumbnail"
                  class="object-cover w-full h-full"
                />
              </div>
            </div>
            <div class="flex bg-[#f5f5f5]/50 rounded-lg flex-col pt-4">
              <p class="text-sm text-neutral-500 font-sans px-4">Project 2</p>
              <Book></Book>
            </div>
            <div class="flex bg-[#f5f5f5]/50 rounded-lg p-4 col-span-2 relative overflow-hidden">
              <p class="text-sm text-neutral-500 font-sans">Project 3</p>
              <div
                class="absolute overflow-hidden w-[85%] flex h-full left-[38px] top-[68px] rounded-t-xl bg-gray-300 shadow-screen"
              >
                <img src="https://picsum.photos/1920/580" alt="Project 3 Thumbnail" class="object-cover" />
              </div>
            </div>
            <div class="flex bg-[#f5f5f5]/50 rounded-lg p-4 col-span-2">
              <p class="text-sm text-neutral-500 font-sans">Project 4</p>
            </div>
            <div class="flex bg-[#f5f5f5]/50 rounded-lg p-4">
              <p class="text-sm text-neutral-500 font-sans">Project 5</p>
            </div>
            <div class="flex bg-[#f5f5f5]/50 rounded-lg p-4">
              <p class="text-sm text-neutral-500 font-sans">Project 6</p>
            </div>
            <div class="flex bg-[#f5f5f5]/50 rounded-lg p-4">
              <p class="text-sm text-neutral-500 font-sans">Project 7</p>
            </div>
            <div class="flex bg-[#f5f5f5]/50 rounded-lg p-4">
              <p class="text-sm text-neutral-500 font-sans">Project 8</p>
            </div>
            <div class="flex bg-[#f5f5f5]/50 rounded-lg p-4">
              <p class="text-sm text-neutral-500 font-sans">Project 9</p>
            </div>
            <div class="flex bg-[#f5f5f5]/50 rounded-lg p-4">
              <p class="text-sm text-neutral-500 font-sans">Project 10</p>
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
    </div>
    <!-- Background - behind everything -->
    <div class="absolute -z-1 inset-0 bg-[#ebebeb] mix-blend-luminosity"></div>
  </div>
</template>
