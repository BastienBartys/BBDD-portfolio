<script setup lang="ts"></script>

<template>
    <!-- Mobile Header -->
    <div class="relative sticky flex h-fit inset-x-0 top-0 -m-8 mb-0 p-4 gap-3 items-center justify-center z-50">
      <!-- Title -->
      <img src="/icons/logo.svg" class="aspect-square h-[24px]" />
      <h1 class="text-[32px] leading-[40px]">{{ $t("sidebar.name") }}</h1>
      <!-- Blur Mask -->
      <div class="absolute -z-20 inset-0 mask-b-from-10 backdrop-blur-md"></div>
      <!-- Gradient Background -->
      <div class="absolute -z-10 inset-0 bg-linear-to-b from-[#f5f5f5] to-transparent"></div>
    </div>
</template>
