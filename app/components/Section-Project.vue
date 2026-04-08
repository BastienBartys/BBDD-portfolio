<script setup lang="ts">
import { projects } from "../settings/projects";

const featuredProjects = projects.slice(0, 3);
</script>

<template>
    <div class="box-parent box-parent--project min-h-[920px] h-[100vh]">
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <!-- Title div -->
        <div class="box-child-md justify-center items-center shadow-child col-span-8">
            <h2>Selected Projects</h2>
        </div>
        <ItemGrid></ItemGrid>
        <ItemProject v-if="featuredProjects[0]" :project="featuredProjects[0]"></ItemProject>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemProject v-if="featuredProjects[1]" :project="featuredProjects[1]" class="opacity-25"></ItemProject>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemProject v-if="featuredProjects[2]" :project="featuredProjects[2]" class="opacity-25"></ItemProject>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
        <ItemGrid></ItemGrid>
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