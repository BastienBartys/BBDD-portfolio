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
        <!-- 12 manually written divs -->
        <div class="flex bg-[#f5f5f5] bg-opacity-50 rounded-lg shadow-card p-4"></div>
        <div class="flex bg-[#f5f5f5] bg-opacity-50 rounded-lg shadow-card p-4"></div>
        <div class="flex bg-[#f5f5f5] bg-opacity-50 rounded-lg shadow-card p-4 col-span-2"></div>
        <div class="flex bg-[#f5f5f5] bg-opacity-50 rounded-lg shadow-card p-4 col-span-2"></div>
        <div class="flex bg-[#f5f5f5] bg-opacity-50 rounded-lg shadow-card p-4"></div>
        <div class="flex bg-[#f5f5f5] bg-opacity-50 rounded-lg shadow-card p-4"></div>
        <div class="flex bg-[#f5f5f5] bg-opacity-50 rounded-lg shadow-card p-4"></div>
        <div class="flex bg-[#f5f5f5] bg-opacity-50 rounded-lg shadow-card p-4"></div>
        <div class="flex bg-[#f5f5f5] bg-opacity-50 rounded-lg shadow-card p-4"></div>
        <div class="flex bg-[#f5f5f5] bg-opacity-50 rounded-lg shadow-card p-4"></div>
      </div>
    </div>
    <!-- Background - behind everything -->
    <div class="absolute -z-1 inset-0 bg-[#ebebeb] mix-blend-luminosity"></div>
  </div>
</template>
