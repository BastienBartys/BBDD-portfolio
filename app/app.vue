<script setup lang="ts">
// Site-wide head tags. Case study pages override the title, description and image
// (app/pages/projects/[slug].vue). The site URL comes from `site.url` in nuxt.config.ts.
const site = useSiteConfig()
const route = useRoute()
const { locale, locales } = useI18n()

const siteName = 'Bastien Bartys'
const homeTitle = 'Bastien Bartys · Design & build solutions that matter.'
const description = 'Product Owner Product Owner turning needs into clear priorities.'
const image = `${site.url}/images/og-image.jpg`
const color = `#363430`

// The page's own address, without query or hash: canonical link and og:url.
const pageUrl = computed(() => new URL(route.path, site.url).href)
// "en-US" → "en_US"
const ogLocale = computed(() =>
  (locales.value.find((l) => l.code === locale.value)?.language ?? 'en-US').replace('-', '_'),
)

useHead({
  link: [{ rel: 'canonical', href: pageUrl }],
})

useSeoMeta({
  //Basic SEO
  author: siteName,
  // Pages set their own title ("Holoffice Case Study · 2021–2024"); the homepage sets none.
  titleTemplate: (title) => (title ? `${title} · ${siteName}` : homeTitle),
  description,

  //Open graph
  ogLocale,
  ogType: 'website',
  ogSiteName: siteName,
  ogUrl: pageUrl,
  ogTitle: homeTitle,
  ogDescription: description,
  ogImage: image,

  //Twitter
  twitterCard: 'summary_large_image',
  twitterImage: image,
  twitterTitle: homeTitle,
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
