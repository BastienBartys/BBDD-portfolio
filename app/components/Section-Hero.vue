<script setup lang="ts">
import ItemStar from './Item-Star.vue';

</script>

<template>
    <div class="box-parent flex flex-col h-[70vh] md:grid md:grid-cols-8 md:aspect-3/1 md:h-auto">
        <!-- Text div -->
        <div class="col-span-3 box-child-md flex flex-col h-1/2 shadow-child md:h-full lg:col-span-2">
            <h1>I design products that drive <span class="text-primary">measurable business outcomes</span>.</h1>
            <p class="body-sm text-black/75">Product designer with a background in art direction and business.</p>
            <div class="relative flex flex-col gap-1 mt-auto">
                <div class="flex gap-2">
                    <item-star></item-star>
                    <p class="title-md">
                        Currently in 
                        <span class="italic">Piacenza, Italy</span>
                    </p>
                </div>
                <p class="label-sm text-black/50">Website  2026 — by Bastien & Matéo</p>
                <!-- Watchface wrapper -->
                <div class="absolute bottom-0 right-0 aspect-square w-[19%] min-w-[80px] p-2 md:hidden">
                    <ItemPastPresentFuture></ItemPastPresentFuture>
                </div>
            </div>
        </div>
        <!-- Gradient div -->
        <div class="col-span-5 flex h-1/2 w-full shadow-child md:h-full lg:col-span-4" style="background-image: url('images/hero-gradient.png'); background-size: cover; background-position: center;">
            <div class="flex w-full mt-auto">
                <div class="flex flex-col w-full items-center gap-1 p-4">
                    <p class="label-lg text-[#F0F0F0] font-bold">x5</p>
                    <p class="label-sm text-[#F0F0F0]">Start-up collab</p>
                </div>
                <div class="flex flex-col w-full items-center gap-1 p-4">
                    <p class="label-lg text-[#F0F0F0] font-bold">2+</p>
                    <p class="label-sm text-[#F0F0F0]">Years of Exp.</p>
                </div>
                <div class="flex flex-col w-full items-center gap-1 p-4">
                    <p class="label-lg text-[#F0F0F0] font-bold">1</p>
                    <p class="label-sm text-[#F0F0F0]">Product launch</p>
                </div>
            </div>
        </div>
        <div class="hidden box-child-md flex-col col-span-2 items-center justify-center shadow-child lg:flex">
            <!-- Watchface wrapper -->
            <div class="flex aspect-square rounded-[999px] w-[50%] min-w-[150px] p-4">
                <ItemPastPresentFuture></ItemPastPresentFuture>
            </div>
            <p class="label-sm text-black/50">Local time</p>
        </div>
    </div>
</template>