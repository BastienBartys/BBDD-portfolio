<script setup lang="ts"></script>

<template>
    <div class="relative flex flex-col w-screen h-screen p-0 md:p-4 box-parent">
        <SectionHeader />
            <!-- Go back link -->
            <NuxtLink to="/" class="flex p-4 link-sm w-fit">← Back to home</NuxtLink>
        <div class="flex flex-col h-full w-full items-center justify-center flex-1 gap-4 p-8 shadow-main">
            <h1>Debby Drago</h1>
            <p class="body-sm text-black/75">This page is under construction</p>
        </div>
        <SectionFooter />
    </div>
</template>