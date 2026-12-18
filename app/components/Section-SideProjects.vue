<script setup lang="ts">
import { projects } from "../settings/projects";

// The side projects live in the almost-white "gray card" section, after the four
// selected case studies. They are still real project entries (case study page,
// AI-clone context, chat suggestions), just presented more compactly.
const sideProjects = [...projects]
    .filter((project) => project.isSideProject)
    .sort((a, b) => a.homeOrder - b.homeOrder);
</script>

<template>
    <div v-if="sideProjects.length" id="more-work" class="flex flex-col">
        <div class="flex items-baseline gap-3 px-8 py-4">
            <p class="text-[21px] leading-[24px] text-black/75">More Work</p>
            <p class="label-sm text-black/25">Side projects &amp; experiments</p>
        </div>
        <div class="box-parent grid grid-cols-1 gap-4 p-4 md:grid-cols-2 md:p-8">
            <ItemSideProject
                v-for="(project, index) in sideProjects"
                :key="project.slug"
                :project="project"
                :index="index"
            />
        </div>
    </div>
</template>
