<script setup lang="ts">
import { projects } from "../settings/projects";

// Two per row on desktop, in homeOrder.
const featured = [...projects]
    .filter((project) => !project.isSideProject)
    .sort((a, b) => a.homeOrder - b.homeOrder)
    .slice(0, 4);
</script>

<template>
    <div id="work">
        <div class="flex px-8 py-4 text-[21px] leading-[24px] text-black/75">Selected Work</div>
        <div class="box-parent grid grid-cols-[32px_repeat(6,1fr)_32px] auto-rows-auto">
            <template v-for="(project, index) in featured" :key="project.slug">
                <!-- Grid cells frame each row of two projects -->
                <ItemGrid v-if="index % 2 === 0" class="hidden md:block"/>
                <ItemProject :project="project" />
                <ItemGrid v-if="index % 2 === 1 || index === featured.length - 1" class="hidden md:block"/>
            </template>
        </div>
    </div>
</template>
