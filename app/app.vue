<script setup lang="ts">
import { deviceViewportContent, viewportContent, viewportScaleScript } from '~/utils/viewportScale'
// Site-wide head tags. Case study pages override the title, description and image
// (app/pages/projects/[slug].vue). The site URL comes from `site.url` in nuxt.config.ts.
const site = useSiteConfig()
const route = useRoute()

const siteName = 'Bastien Bartys'
const homeTitle = 'Bastien Bartys · From user needs to valuable products'
const description = 'Product Owner turning user needs into valuable products: research, prioritization, specifications and prototypes.'
const image = `${site.url}/images/og-image.jpg`
// Matches the warm canvas behind the white cards (main.css --color-canvas).
const color = '#F3F2EE'

// The page's own address, without query or hash: canonical link and og:url.
const pageUrl = computed(() => new URL(route.path, site.url).href)

// Below 440px, scale the 440px layout down instead of reflowing (utils/viewportScale.ts).
// The inline script sets the tag before the first paint; this keeps the head manager
// on the same value, and follows the phone when it turns.
const viewport = ref(import.meta.client ? deviceViewportContent() : viewportContent(0))
if (import.meta.client) {
  const update = () => setTimeout(() => (viewport.value = deviceViewportContent()), 50)
  onMounted(() => window.addEventListener('orientationchange', update))
  onUnmounted(() => window.removeEventListener('orientationchange', update))
}

useHead({
  meta: [{ key: 'viewport', name: 'viewport', content: viewport }],
  link: [{ rel: 'canonical', href: pageUrl }],
  script: [{ key: 'viewport-scale', innerHTML: viewportScaleScript, tagPriority: 'critical' }],
})

useSeoMeta({
  // Basic SEO
  author: siteName,
  // Pages set their own title ("Holoffice Case Study · 2021–2024"); the homepage sets none.
  titleTemplate: title => (title ? `${title} · ${siteName}` : homeTitle),
  description,

  // Open graph
  ogLocale: 'en_GB',
  ogType: 'website',
  ogSiteName: siteName,
  ogUrl: pageUrl,
  ogTitle: homeTitle,
  ogDescription: description,
  ogImage: image,

  // Twitter
  twitterCard: 'summary_large_image',
  twitterImage: image,
  twitterTitle: homeTitle,
  twitterDescription: description,

  // Theme colors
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
  font-family: "Instrument Serif", ui-serif, Georgia, serif;
  color: #161614;
  background-color: transparent;
}
</style>
