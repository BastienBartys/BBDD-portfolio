<script setup lang="ts">
import SectionFooter from '~/components/Section-Footer.vue';
</script>

<template>
  <div class="overflow-hidden relative flex flex-col w-full p-0 md:p-4 shadow-main">
    <SectionSeparator />
    <SectionHero />
    <SectionSeparator />
    <SectionProject />
    <SectionSeparator />
    <SectionAbout />
    <SectionTestimonials />
    <SectionFooter />
    <SectionPerso />
  </div>
</template>
