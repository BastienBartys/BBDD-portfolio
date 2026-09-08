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
    <div id="work">
        <div class="flex px-8 py-4 text-[21px] leading-[24px] text-black/75">Selected Work</div>
        <div class="box-parent grid grid-cols-[32px_repeat(6,1fr)_32px] auto-rows-auto">
            <!-- New row (Project 1/2) -->
            <ItemGrid class="hidden md:block"/>
            <ItemProject v-if="projectArmoni" :project="projectArmoni" />
            <ItemProject v-if="projectSeve" :project="projectSeve" />
            <ItemGrid class="hidden md:block"/>
            <!-- New row (Project 3/4) -->
            <ItemGrid class="hidden md:block"/>
            <ItemProject v-if="projectHoloffice" :project="projectHoloffice" />
            <ItemProject v-if="projectDebbyDrago" :project="projectDebbyDrago" />
            <ItemGrid class="hidden md:block"/>
        </div>
    </div>
</template>