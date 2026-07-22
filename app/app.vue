<script setup lang="ts">

const title = 'Bastien Bartys'
const description = 'Portfolio of a thinker who designs & builds solutions that matter.'
const url = 'https://bastienbartys.com'
const image = `${url}/images/og-image.jpg`
const color = `#363430`

useViewportScale()

useSeoMeta({
  //Basic SEO
  author: 'Bastien Bartys',
  title: title,
  titleTemplate: 'Bastien BARTYS · Design & build solutions that matter.',
  
  //Open graph
  ogLocale: 'en_GB',
  ogType: 'website',
  ogSiteName: 'Bastien Bartys',
  ogUrl: url,
  ogTitle: title,
  ogDescription: description,
  ogImage: image,

  //Twitter
  twitterCard: 'summary_large_image',
  twitterImage: image,
  twitterTitle: title,
  twitterDescription: description,

  //Theme colors
  themeColor: color,
  msapplicationTileColor: color,
})
</script>

<template>
  <ClientOnly>
    <CustomCursor />
  </ClientOnly>
  <UApp>
    <NuxtPage />
  </UApp>
</template>

<style>
body,
html,
#__nuxt {
  margin: 0;
  padding: 0;
  height: 100%;
  font-family: "Instrument Serif";
  color: black;
  background-color: transparent;
}
</style>
