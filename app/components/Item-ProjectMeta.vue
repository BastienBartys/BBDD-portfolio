<script setup lang="ts">
import type { EntryProject } from '../settings/projects'

// The top row of a project card (Item-Project, Item-SideProject): the company in
// green on the left, the dates on the right. Extra classes go on the row.
defineProps<{
  project: EntryProject
}>()
</script>

<template>
  <div class="flex items-start justify-between gap-4 font-sans text-label uppercase">
    <p class="font-medium text-accent/75">{{ project.company }}</p>
    <p class="tabular-nums text-ink/45">{{ project.date }}</p>
  </div>
</template>
