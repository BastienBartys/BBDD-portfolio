<script setup lang="ts"></script>
<template>
  <div class="relative h-full flex bg-transparent">
    <HeaderMobile class="md:hidden"></HeaderMobile>
    <Sidebar class="hidden md:flex"></Sidebar>
    <ProjectGrid class="hidden md:flex"></ProjectGrid>
    <ProjectGridV2 class="md:hidden"></ProjectGridV2>
    <!-- Background Mix - behind everything -->
    <div class="absolute -z-1 inset-0 bg-[#ebebeb] mix-blend-luminosity"></div>
    <!-- Local Gradient Background - behind everything -->
    <div class="absolute -z-10 inset-0 bg-local-gradient"></div>
  </div>
</template>
