<script setup lang="ts">
import { projects } from "../settings/projects";

// The side projects sit in a recessed tray after the four selected case studies.
// They are still real project entries (case study page, AI-clone context, chat
// suggestions), just presented more compactly.
const sideProjects = [...projects]
    .filter((project) => project.isSideProject)
    .sort((a, b) => a.homeOrder - b.homeOrder);
</script>

<template>
    <section v-if="sideProjects.length" id="more-work" aria-labelledby="more-work-title" class="flex flex-col gap-10 lg:gap-14">
        <ItemSectionHeading index="02" eyebrow="Side projects & experiments" title="More Work" heading-id="more-work-title" />

        <div class="paper-well grid grid-cols-1 gap-3 p-2.5 sm:grid-cols-2 sm:gap-4 sm:p-4 lg:gap-5 lg:p-5">
            <ItemSideProject
                v-for="(project, index) in sideProjects"
                :key="project.slug"
                :project="project"
                :index="index"
            />
        </div>
    </section>
</template>
