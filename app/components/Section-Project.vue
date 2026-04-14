<script setup lang="ts">
import { projects } from "../settings/projects";

const featuredProjects = projects.slice(0, 3);
</script>

<template>
    <div class="box-parent grid grid-cols-8 md:fit grid-rows-[32px_auto_repeat(6,minmax(0,auto))_32px] md:grid-rows-[32px_auto_repeat(6,minmax(0,1fr))_32px] md:h-[920px]">
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <!-- Title div -->
        <div class="box-child-md flex justify-center items-center shadow-child col-span-8">
            <h2>Selected Projects</h2>
        </div>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemProject v-if="featuredProjects[0]" :project="featuredProjects[0]"></ItemProject>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemProject v-if="featuredProjects[1]" :project="featuredProjects[1]"></ItemProject>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemProject v-if="featuredProjects[2]" :project="featuredProjects[2]"></ItemProject>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemGrid class="hidden xl:block"></ItemGrid>
        <ItemGrid class="hidden md:block"></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
    </div>   
</template>