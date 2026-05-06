<script setup lang="ts">
import SectionFooter from '~/components/Section-Footer.vue';

const { setLocale } = useI18n();
</script>

<template>
  <div class="relative flex flex-col w-full p-0 md:p-4 shadow-main">
    <SectionHeader />
    <SectionHero />
    <SectionProject />
    <SectionAbout />  
    <SectionTestimonials />
    <SectionFooter />
    <SectionPerso />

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