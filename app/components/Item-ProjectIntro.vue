<script setup lang="ts">
import type { EntryProject } from '../settings/projects'

// The title and description of a project card (Item-Project, Item-SideProject).
// With a page (`ctaLink`), the title is a stretched link that makes the whole card
// clickable; without one, it's plain text. Two root elements, so the card's own
// wrapper decides the spacing.
defineProps<{
  project: EntryProject
  /** Stops the browser's link drag, for cards in a row the mouse can drag. */
  noLinkDrag?: boolean
}>()
</script>

<template>
  <h3 class="text-balance font-serif text-title-lg font-normal text-ink lg:text-title-xl">
    <NuxtLink v-if="project.ctaLink" :to="project.ctaLink" class="stretched-link" :draggable="noLinkDrag ? 'false' : undefined">{{ project.title }}</NuxtLink>
    <template v-else>{{ project.title }}</template>
  </h3>
  <p class="text-pretty font-sans text-copy text-ink/72 lg:text-copy-lg">{{ project.description }}</p>
</template>
