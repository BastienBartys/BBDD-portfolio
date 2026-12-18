<script setup lang="ts">
import SectionFooter from '~/components/Section-Footer.vue';

// Person structured data for search results (issue #23). Add `jobTitle` once the
// positioning is settled (issue #16).
const site = useSiteConfig()
useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Bastien Bartys',
      url: site.url,
      image: `${site.url}/images/profile_pic.png`,
      sameAs: ['https://www.linkedin.com/in/bb-dd'],
    }),
  }],
})
</script>

<template>
  <div class="overflow-hidden relative flex flex-col items-center w-full p-0 bg-body md:p-4 shadow-main">
    <SectionHero class="max-w-[1200px]"/>
    <SectionProject class="max-w-[1200px]"/>
    <SectionSideProjects class="max-w-[1200px]"/>
    <SectionTestimonials class="max-w-[1200px]"/>
    <SectionAbout class="max-w-[1200px]"/>
    <SectionFooter class="max-w-[1200px]"/>
  </div>
</template>
