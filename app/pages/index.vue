<script setup lang="ts">
const { setLocale } = useI18n();
</script>

<template>
  <div class="flex flex-col h-screen w-screen p-4 bg-body">
    <Header></Header>
    <Hero></Hero>

      <!-- Local Gradient Background - behind everything -->
      <!-- <div class="absolute -z-10 inset-0 bg-local-gradient"></div> -->
      
      <!-- Language Switcher
      <div class="absolute top-4 right-4 z-20">
        <h1>{{ $t("homepage.title") }}</h1>
      <button @click="setLocale('fr')">FR</button>
      <button @click="setLocale('en')">EN</button>
    </div>-->
  </div>
  </template>