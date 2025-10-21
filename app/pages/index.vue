<script setup lang="ts">
const { setLocale } = useI18n();
</script>
<template>
  <div class="relative h-full flex bg-transparent p-4 gap-4">
    <HeaderMobile class="md:hidden"></HeaderMobile>
    <Sidebar class="hidden md:flex"></Sidebar>
    <ProjectGrid class=""></ProjectGrid>
    <!-- Local Gradient Background - behind everything -->
    <div class="absolute -z-10 inset-0 bg-local-gradient"></div>
    <!-- Language Switcher
    <div class="absolute top-4 right-4 z-20">
      <h1>{{ $t("homepage.title") }}</h1>
      <button @click="setLocale('fr')">FR</button>
      <button @click="setLocale('en')">EN</button>
    </div>-->
  </div>
</template>
