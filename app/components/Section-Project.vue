<script setup lang="ts">
import { projects } from "../settings/projects";

const featuredProjects = projects.slice(0, 3);
</script>

<template>
    <div id="projects" class="box-parent grid grid-cols-[32px_repeat(6,auto)_32px] auto-rows-auto">
        <ItemGridTest class="h-[32px]"/>
        <ItemGridTest />
        <ItemGridTest />
        <ItemGridTest />
        <ItemGridTest />
        <ItemGridTest />
        <ItemGridTest />
        <ItemGridTest />
        <!-- Title div -->
        <div class="box-child-md flex justify-center items-center shadow-child col-span-8">
            <h2>Selected Projects</h2>
        </div>
        <ItemGrid class="hidden md:block" />
        <ItemGrid class="hidden xl:block" />
        <ItemProjectV2 v-if="featuredProjects[0]" :project="featuredProjects[0]" />
        <ItemGrid class="hidden xl:block" />
        <ItemGrid class="hidden md:block" />
        <ItemGrid class="hidden md:block" />
        <ItemGrid class="hidden xl:block" />
        <ItemGrid class="hidden xl:block" />
        <ItemGrid class="hidden md:block" />
        <ItemGrid class="hidden md:block" />
        <ItemGrid class="hidden xl:block" />
        <ItemProjectV2 v-if="featuredProjects[1]" :project="featuredProjects[1]" />
        <ItemGrid class="hidden xl:block" />
        <ItemGrid class="hidden md:block" />
        <ItemGrid class="hidden md:block" />
        <ItemGrid class="hidden xl:block" />
        <ItemGrid class="hidden xl:block" />
        <ItemGrid class="hidden md:block" />
        <ItemGrid class="hidden md:block" />
        <ItemGrid class="hidden xl:block" />
        <ItemProjectV2 v-if="featuredProjects[2]" :project="featuredProjects[2]" />
        <ItemGrid class="hidden xl:block" />
        <ItemGrid class="hidden md:block" />
        <ItemGrid class="hidden md:block" />
        <ItemGrid class="hidden xl:block" />
        <ItemGrid class="hidden xl:block" />
        <ItemGrid class="hidden md:block" />
        <ItemGridTest class="h-[32px]"/>
        <ItemGridTest />
        <ItemGridTest />
        <ItemGridTest />
        <ItemGridTest />
        <ItemGridTest />
        <ItemGridTest />
        <ItemGridTest />
    </div>   
</template>