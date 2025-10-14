<script setup lang="ts">
const { t, locale, setLocale } = useI18n();
</script>
<template>
  <div class="relative h-full flex bg-transparent">
    <HeaderMobile class="md:hidden"></HeaderMobile>
    <Sidebar class="hidden md:flex"></Sidebar>
    <ProjectGrid class=""></ProjectGrid>
    <!-- <ProjectGridV2 class="md:hidden"></ProjectGridV2> -->
    <!-- Background Mix - behind everything -->
    <div class="absolute -z-1 inset-0 bg-[#ebebeb] mix-blend-luminosity"></div>
    <!-- Local Gradient Background - behind everything -->
    <div class="absolute -z-10 inset-0 bg-local-gradient"></div>
    <!-- Language Switcher -->
    <div class="absolute top-4 right-4 z-20">
      <h1>{{ $t("homepage.title") }}</h1>
      <button @click="setLocale('fr')">FR</button>
      <button @click="setLocale('en')">EN</button>
    </div>
  </div>
</template>
