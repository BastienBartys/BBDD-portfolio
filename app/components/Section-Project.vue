<script setup lang="ts">
import { projects } from "../settings/projects";

// The four case studies, in homeOrder. Side projects are in Section-SideProjects.
const featured = [...projects]
    .filter((project) => !project.isSideProject)
    .sort((a, b) => a.homeOrder - b.homeOrder)
    .slice(0, 4);
</script>

<template>
    <section id="work" aria-labelledby="work-title" class="flex flex-col gap-10 lg:gap-14">
        <ItemSectionHeading index="01" eyebrow="Case studies" title="Selected Work" heading-id="work-title">
            <p class="text-body">
                Four case studies. Each page has an AI clone of me you can ask about the work.
            </p>
        </ItemSectionHeading>

        <div class="flex flex-col gap-4 sm:gap-6 lg:gap-8">
            <ItemProject
                v-for="(project, index) in featured"
                :key="project.slug"
                :project="project"
                :index="index"
            />
        </div>
    </section>
</template>
