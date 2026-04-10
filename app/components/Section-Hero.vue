<script setup lang="ts">
import ItemStar from './Item-Star.vue';

</script>

<template>
    <div class="box-parent h-[60vh] min-h-[440px]">
        <!-- Text div -->
        <div class="box-child-md bg-bg flex-col shadow-child col-span-2">
            <h1>I design products that drive <span class="text-primary">measurable business outcomes</span>.</h1>
            <body-sm class="text-black/75">Product designer with a background in art direction and business.</body-sm>
            <div class="flex flex-col gap-1 mt-auto">
                <div class="flex gap-2">
                    <item-star></item-star>
                    <title-md>
                        Currently in 
                        <span class="italic">Piacenza, Italy</span>
                    </title-md>
                </div>
                <label-sm class="text-black/50">Website  2026 — by Bastien & Matéo</label-sm>
            </div>
        </div>
        <!-- Gradient div -->
        <div class="flex col-span-4 shadow-child" style="background-image: url('images/hero-gradient.png'); background-size: cover; background-position: center;">
            <div class="flex w-full mt-auto">
                <div class="flex flex-col w-full items-center gap-1 p-4">
                    <label-lg class="text-[#F0F0F0] font-bold">x5</label-lg>
                    <label-sm class="text-[#F0F0F0]">Start-up collab</label-sm>
                </div>
                <div class="flex flex-col w-full items-center gap-1 p-4">
                    <label-lg class="text-[#F0F0F0] font-bold">2+</label-lg>
                    <label-sm class="text-[#F0F0F0]">Years of Exp.</label-sm>
                </div>
                <div class="flex flex-col w-full items-center gap-1 p-4">
                    <label-lg class="text-[#F0F0F0] font-bold">1</label-lg>
                    <label-sm class="text-[#F0F0F0]">Product launch</label-sm>
                </div>
            </div>
        </div>
        <!-- Watchface div -->
        <div class="box-child-md flex-col col-span-2 items-center justify-center shadow-child">
            <div class="flex w-[50%] aspect-square rounded-full p-4 border border-[#E0E0E0] bg-bg"></div>
            <label-sm class="text-black/50">Local time</label-sm>
        </div>
    </div>
</template>