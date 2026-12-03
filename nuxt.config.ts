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
  routeRules: {
    "/holoffice": { redirect: "/projects/holoffice" },
    "/holoffice/**": { redirect: "/projects/holoffice" },
    "/fr/holoffice": { redirect: "/fr/projects/holoffice" },
    "/fr/holoffice/**": { redirect: "/fr/projects/holoffice" },
    "/debbydrago": { redirect: "/projects/debbydrago" },
    "/debbydrago/**": { redirect: "/projects/debbydrago" },
    "/fr/debbydrago": { redirect: "/fr/projects/debbydrago" },
    "/fr/debbydrago/**": { redirect: "/fr/projects/debbydrago" },
    "/seve": { redirect: "/projects/seve" },
    "/seve/**": { redirect: "/projects/seve" },
    "/seves": { redirect: "/projects/seve" },
    "/fr/seve": { redirect: "/fr/projects/seve" },
    "/fr/seve/**": { redirect: "/fr/projects/seve" },
    "/fr/seves": { redirect: "/fr/projects/seve" },
    // Route rules match case-insensitively (Nuxt ≥ 4.6), so these also cover /ARMoni.
    "/armoni": { redirect: "/projects/armoni" },
    "/armoni/**": { redirect: "/projects/armoni" },
    "/fr/armoni": { redirect: "/fr/projects/armoni" },
    "/fr/armoni/**": { redirect: "/fr/projects/armoni" },
  },
  runtimeConfig: {
    openrouterApiKey: "",
    // Reverse proxies in front of the server, to find the visitor's IP for the chat rate
    // limits (server/utils/chatRequest.ts → clientIp). Env: NUXT_CHAT_TRUSTED_PROXIES.
    chatTrustedProxies: 1,
  },
  fonts: {
    defaults: {
      weights: [400, 500, 700],
    },
  },
});
