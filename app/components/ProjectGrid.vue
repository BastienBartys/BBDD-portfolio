<script setup lang="ts">
// No projects array needed
</script>

<template>
  <!-- Grid master frame -->
  <div class="relative flex flex-1 inset-0">
    <!-- Wrapper for z-index -->
    <div class="w-full p-4 z-10 overflow-auto overlay-scroll">
      <!-- Grid Style -->
      <div class="grid grid-cols-4 grid-rows-3 gap-2 size-full">
        <!-- 12 manually written divs with Project 1, 2, 3 -->
        <div class="flex bg-[#f5f5f5]/50 rounded-lg shadow-card flex-col p-4">
          <p class="text-sm text-neutral-500 font-sans">Project 1</p>
        </div>
        <div class="flex bg-[#f5f5f5]/50 rounded-lg shadow-card flex-col p-4">
          <p class="text-sm text-neutral-500 font-sans">Project 2</p>
        </div>
        <div class="flex bg-[#f5f5f5]/50 rounded-lg shadow-card p-4 col-span-2">
          <p class="text-sm text-neutral-500 font-sans">Project 3</p>
        </div>
        <div class="flex bg-[#f5f5f5]/50 rounded-lg shadow-card p-4 col-span-2">
          <p class="text-sm text-neutral-500 font-sans">Project 4</p>
        </div>
        <div class="flex bg-[#f5f5f5]/50 rounded-lg shadow-card p-4">
          <p class="text-sm text-neutral-500 font-sans">Project 5</p>
        </div>
        <div class="flex bg-[#f5f5f5]/50 rounded-lg shadow-card p-4">
          <p class="text-sm text-neutral-500 font-sans">Project 6</p>
        </div>
        <div class="flex bg-[#f5f5f5]/50 rounded-lg shadow-card p-4">
          <p class="text-sm text-neutral-500 font-sans">Project 7</p>
        </div>
        <div class="flex bg-[#f5f5f5]/50 rounded-lg shadow-card p-4">
          <p class="text-sm text-neutral-500 font-sans">Project 8</p>
        </div>
        <div class="flex bg-[#f5f5f5]/50 rounded-lg shadow-card p-4">
          <p class="text-sm text-neutral-500 font-sans">Project 9</p>
        </div>
        <div class="flex bg-[#f5f5f5]/50 rounded-lg shadow-card p-4">
          <p class="text-sm text-neutral-500 font-sans">Project 10</p>
        </div>
      </div>
    </div>
    <!-- Background - behind everything -->
    <div class="absolute -z-1 inset-0 bg-[#ebebeb] mix-blend-luminosity"></div>
  </div>
</template>
