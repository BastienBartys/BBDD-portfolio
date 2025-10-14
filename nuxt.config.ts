import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/styles/main.css"],
  modules: ["@nuxt/fonts", "@nuxt/icon", "@nuxt/eslint", "@vueuse/nuxt", "@nuxt/ui", "@nuxtjs/mdc"],
  vite: {
    plugins: [tailwindcss()],
  },
  runtimeConfig: {
    openrouterApiKey: "",
  },
  fonts: {
    defaults: {
      weights: [400, 500, 600, 700, 800, 900],
    },
  },
});
