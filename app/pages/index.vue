<script setup lang="ts"></script>
<template>
  <div class="relative h-full flex bg-transparent">
    <HeaderMobile class="visible md:hidden"></HeaderMobile>
    <Sidebar class="hidden md:flex"></Sidebar>
    <ProjectGrid class="hidden md:flex"></ProjectGrid>
    <ProjectGridV2 class="visible md:hidden"></ProjectGridV2>
    <div class="absolute -z-10 inset-0 bg-local-gradient"></div>
  </div>
</template>
