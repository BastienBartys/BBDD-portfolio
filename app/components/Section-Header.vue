<script setup lang="ts">
// Floating paper nav that stays at the top of the homepage. The anchors point at the
// ids of the sections below (index.vue).
const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]
</script>

<template>
  <header class="sticky top-3 z-40 pt-3 sm:top-4 sm:pt-5">
    <nav
      aria-label="Main"
      class="flex items-center justify-between gap-3 rounded-full bg-paper/80 py-1.5 pl-1.5 pr-1.5 shadow-card backdrop-blur-md backdrop-saturate-150 sm:pr-2"
    >
      <NuxtLink to="/" class="group flex min-h-11 items-center gap-2.5 rounded-full pl-1 pr-3" aria-label="Bastien Bartys, home">
        <span class="grid size-9 place-items-center rounded-full bg-paper card-hairline">
          <img src="/icons/logo.svg" alt="" width="20" height="20" class="size-5 opacity-80 transition-opacity group-hover:opacity-100" />
        </span>
        <span class="hidden font-serif text-[19px] leading-none tracking-[-0.01em] text-ink min-[420px]:inline">Bastien Bartys</span>
      </NuxtLink>

      <ul class="flex items-center gap-0.5">
        <li v-for="link in links" :key="link.href">
          <a
            :href="link.href"
            class="flex min-h-11 items-center rounded-full px-3 font-sans text-[14px] tracking-[-0.01em] text-ink/65 transition-colors hover:bg-well hover:text-ink sm:px-4"
          >{{ link.label }}</a>
        </li>
      </ul>
    </nav>
  </header>
</template>
