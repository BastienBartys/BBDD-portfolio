import tailwindcss from "@tailwindcss/vite";
import { projects } from "./app/settings/projects";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  css: ["~/styles/main.css"],
  modules: ["@nuxt/fonts", "@nuxt/icon", "@nuxt/eslint", "@vueuse/nuxt", "@nuxt/ui", "@nuxtjs/mdc", "nuxt-security", "@nuxtjs/sitemap"],
  // Canonical links, og:url, og:image and the sitemap resolve against this URL.
  site: {
    url: "https://bastienbartys.com",
    name: "Bastien Bartys",
  },
  // A single /sitemap.xml (public/robots.txt points there). Static pages are found
  // automatically; case studies come from projects.ts.
  sitemap: {
    urls: projects
      .filter((p) => p.ctaLink?.startsWith("/projects/"))
      .map((p) => p.ctaLink!),
    zeroRuntime: true,
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ['gsap', 'gsap/ScrollTrigger'],
    },
  },
  routeRules: {
    // The French version was dropped (issue #22). Old /fr links go to the same English page.
    "/fr": { redirect: { to: "/", statusCode: 301 } },
    "/fr/**": { redirect: { to: "/**", statusCode: 301 } },
    // The sitemap index only existed for the two locales; search consoles may still ask for it.
    "/sitemap_index.xml": { redirect: { to: "/sitemap.xml", statusCode: 301 } },
    "/holoffice": { redirect: "/projects/holoffice" },
    "/holoffice/**": { redirect: "/projects/holoffice" },
    "/debbydrago": { redirect: "/projects/debbydrago" },
    "/debbydrago/**": { redirect: "/projects/debbydrago" },
    "/seve": { redirect: "/projects/seve" },
    "/seve/**": { redirect: "/projects/seve" },
    "/seves": { redirect: "/projects/seve" },
    // Route rules match case-insensitively (Nuxt ≥ 4.6), so these also cover /ARMoni.
    "/armoni": { redirect: "/projects/armoni" },
    "/armoni/**": { redirect: "/projects/armoni" },
  },
  runtimeConfig: {
    openrouterApiKey: "",
    // NUXT_CHAT_MODEL overrides the chat's default model (CHAT_MODEL in server/utils/openrouter.ts).
    chatModel: "",
  },
  // Security headers (issue #11). Everything the site loads is same-origin: scripts, fonts
  // (@nuxt/fonts self-hosts them), images, videos and the chat stream. Nuxt's inline config
  // script gets a per-request nonce, so scripts don't need 'unsafe-inline'.
  security: {
    headers: {
      contentSecurityPolicy: {
        "default-src": ["'self'"],
        "base-uri": ["'none'"],
        "object-src": ["'none'"],
        "frame-ancestors": ["'none'"],
        "form-action": ["'self'"],
        // 'strict-dynamic' + nonce: only scripts Nuxt rendered (and the ones they load) run.
        // 'self', https: and 'unsafe-inline' are fallbacks that browsers ignore when they
        // support nonces.
        "script-src": ["'self'", "https:", "'unsafe-inline'", "'strict-dynamic'", "'nonce-{{nonce}}'"],
        "script-src-attr": ["'none'"],
        // Vue :style bindings, GSAP and the hero shader set inline styles.
        "style-src": ["'self'", "'unsafe-inline'"],
        "img-src": ["'self'", "data:"],
        "font-src": ["'self'", "data:"],
        "media-src": ["'self'"],
        "connect-src": ["'self'"],
        // Browsers don't upgrade localhost, so `node .output/server/index.mjs` still works.
        "upgrade-insecure-requests": true,
      },
      // Nothing here needs cross-origin isolation; off so a future cross-origin embed
      // (a video player, say) isn't silently blocked.
      crossOriginEmbedderPolicy: false,
      referrerPolicy: "strict-origin-when-cross-origin",
      xFrameOptions: "DENY",
      strictTransportSecurity: { maxAge: 31536000, includeSubdomains: true },
    },
    // The chat has its own per-visitor limits and daily budget (server/utils/rateLimit.ts).
    // The module's limiter counts every request, assets included, per server instance.
    rateLimiter: false,
    // It rejects requests whose query or body looks like HTML, which would refuse chat
    // questions about code. Output is escaped instead (no v-html, see eslint.config.mjs).
    xssValidator: false,
    // Keep console.error: chat failures are logged on the server.
    removeLoggers: false,
  },
  // ESLint is also the formatter (issue #74): `pnpm lint:fix` formats, `pnpm lint` fails
  // on unformatted code. The rules are @nuxt/eslint's stylistic defaults.
  eslint: {
    config: {
      stylistic: true,
    },
  },
  fonts: {
    defaults: {
      weights: [400, 500, 700],
    },
  },
});
