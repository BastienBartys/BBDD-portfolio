<script setup lang="ts">
import { projects } from "../settings/projects";

const [
  projectHoloffice,
  projectDebbyDrago,
  projectSeve,
  projectArmoni,
] = projects.slice(0, 4);
</script>

<template>
    <div id="projects" class="box-parent grid grid-cols-[32px_repeat(6,auto)_32px] xl:grid-cols-8 auto-rows-auto">
        <!-- New row (Start separator) -->
        <ItemGrid class="h-[32px]"/>
        <ItemGrid />
        <ItemGrid />
        <ItemGrid />
        <ItemGrid />
        <ItemGrid />
        <ItemGrid />
        <ItemGrid />
        <!-- New row (Title) -->
        <div class="box-child-md flex justify-center items-center shadow-child col-span-8">
            <h2>Selected Projects</h2>
        </div>
        <!-- New row (Project separator) -->
        <ItemGrid class="hidden md:block h-[32px]"/>
        <ItemGrid class="hidden md:block col-span-3"/>
        <ItemGrid class="hidden md:block col-span-3"/>
        <ItemGrid class="hidden md:block h-[32px]"/>
        <!-- New row (Project 1/2) -->
        <ItemGrid class="hidden md:block"/>
        <ItemProject v-if="projectHoloffice" :project="projectHoloffice" />
        <ItemProject v-if="projectSeve" :project="projectSeve" />
        <ItemGrid class="hidden md:block"/>
        <!-- New row (Project separator) -->
        <ItemGrid class="hidden md:block h-[32px]"/>
        <ItemGrid class="hidden md:block col-span-3"/>
        <ItemGrid class="hidden md:block col-span-3"/>
        <ItemGrid class="hidden md:block h-[32px]"/>
        <!-- New row (Project 3/4) -->
        <ItemGrid class="hidden md:block"/>
        <ItemProject v-if="projectArmoni" :project="projectArmoni" />
        <ItemProject v-if="projectDebbyDrago" :project="projectDebbyDrago" />
        <ItemGrid class="hidden md:block"/>
        <!-- New row (End separator) -->
        <ItemGrid class="h-[32px]"/>
        <ItemGrid />
        <ItemGrid />
        <ItemGrid />
        <ItemGrid />
        <ItemGrid />
        <ItemGrid />
        <ItemGrid />
    </div>   
</template>