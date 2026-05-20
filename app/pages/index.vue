<script setup lang="ts">
import SectionFooter from '~/components/Section-Footer.vue';

const { showChessFlash, pageRevealed, onChessFlashDone } = useChessFlash()
</script>

<template>
  <div class="homepage">
    <ChessFlashScreen v-if="showChessFlash" @done="onChessFlashDone" />

    <div
      class="homepage__content relative flex flex-col w-full p-0 md:p-4 shadow-main"
      :class="{ 'homepage__content--visible': pageRevealed }"
      :inert="!pageRevealed || undefined"
      :aria-hidden="!pageRevealed || undefined"
    >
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
  </div>
</template>

<style scoped>
.homepage__content {
  visibility: hidden;
  pointer-events: none;
}

.homepage__content--visible {
  visibility: visible;
  pointer-events: auto;
}
</style>
