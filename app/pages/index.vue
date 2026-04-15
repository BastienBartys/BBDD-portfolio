<script setup lang="ts">
import SectionFooter from '~/components/Section-Footer.vue';

const { setLocale } = useI18n();
</script>

<template>
  <div class="relative overflow-y-auto flex flex-col w-screen p-0 md:p-4 shadow-main bg-body">
    <SectionHeader></SectionHeader>
    <SectionHero></SectionHero>
    <SectionProject></SectionProject>
    <SectionAbout></SectionAbout>  
    <SectionTestimonials></SectionTestimonials>
    <SectionFooter></SectionFooter>
    <SectionPerso></SectionPerso>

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