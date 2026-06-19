import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  css: ["~/styles/main.css"],
  modules: ["@nuxt/fonts", "@nuxt/icon", "@nuxt/eslint", "@vueuse/nuxt", "@nuxt/ui", "@nuxtjs/mdc", "@nuxtjs/i18n"],
  i18n: {
    locales: [
      { code: "en", language: "en-US", file: "en.yml", name: "English" },
      { code: "fr", language: "fr-FR", file: "fr.yml", name: "Français" },
    ],
    defaultLocale: "en",
    strategy: "prefix_except_default",
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: "i18n_redirected",
      redirectOn: "root",
      alwaysRedirect: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ['gsap', 'gsap/ScrollTrigger'],
    },
  },
  runtimeConfig: {
    openrouterApiKey: "",
  },
  fonts: {
    defaults: {
      weights: [400, 500, 700],
    },
  },
});
