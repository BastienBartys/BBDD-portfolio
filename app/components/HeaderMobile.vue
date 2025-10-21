<script setup lang="ts"></script>

<template>
  <!-- Mobile Header -->
  <div class="absolute flex w-full gap-3 items-center justify-center z-50 p-4">
    <!-- Title -->
    <img src="/icons/logo.svg" class="size-[32px]" />
    <h1 class="text-[40px] leading-[52px]">{{ $t("sidebar.name") }}</h1>
    <!-- Blur Mask -->
    <div class="absolute -z-20 inset-0 mask-b-from-10 backdrop-blur-md"></div>
    <!-- Gradient Background -->
    <div class="absolute -z-10 inset-0 bg-linear-to-b from-[#f5f5f5] to-transparent"></div>
  </div>
</template>
