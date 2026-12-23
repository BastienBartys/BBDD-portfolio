<script setup lang="ts">
import { projects } from "../settings/projects";

// The four case studies, in homeOrder. Side projects are in Section-SideProjects.
const featured = [...projects]
    .filter((project) => !project.isSideProject)
    .sort((a, b) => a.homeOrder - b.homeOrder)
    .slice(0, 4);
</script>

<template>
    <section id="work" aria-labelledby="work-title" class="flex flex-col gap-8">
        <ItemSectionHeading eyebrow="Case studies" title="Selected Work" heading-id="work-title">
            <p>Each page has an AI clone<br class="hidden md:inline"> to whom<br class="md:hidden"> you can ask about my work.</p>
        </ItemSectionHeading>

        <div class="flex flex-col gap-4 lg:gap-8">
            <ItemProject
                v-for="(project, index) in featured"
                :key="project.slug"
                :project="project"
                :flipped="index % 2 === 1"
            />
        </div>
    </section>
</template>
