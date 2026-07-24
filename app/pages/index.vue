<script setup lang="ts">
import SectionFooter from '~/components/Section-Footer.vue';
</script>

<template>
  <div class="overflow-hidden relative flex flex-col items-center w-full p-0 bg-body md:p-4 shadow-main">
    <SectionHero class="max-w-[1200px]"/>
    <SectionProject class="max-w-[1200px]"/>
    <SectionAbout class="max-w-[1200px]"/>
    <SectionTestimonials class="max-w-[1200px]"/>
    <SectionFooter class="max-w-[1200px]"/>
    <SectionPerso class="max-w-[1200px]"/>
  </div>
</template>
