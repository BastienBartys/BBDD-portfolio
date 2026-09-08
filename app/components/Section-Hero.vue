<script setup lang="ts">
import ItemStar from './Item-Star.vue';

</script>

<template>
    <div class="box-parent flex flex-col">
        <SectionSeparator />  
        <div class="box-parent flex flex-col gap-4 p-8 md:grid md:grid-cols-[32px_repeat(6,1fr)_32px] md:gap-0 md:p-0 md:h-[350px]">
            <ItemGrid class="hidden col-span-1 md:block" />
            <!-- Text -->
            <div class="relative flex flex-col gap-4 md:p-8 md:shadow-child md:col-span-2 md:justify-center">
                <div class="flex h-fit gap-2">
                    <div class="overflow-hidden flex rounded-[4px] h-[40px] bg-button shadow-button aspect-square">
                        <img src="/images/profile_pic_bg.png" class="aspect-square h-full"/>
                    </div>
                    <div class="flex flex-col">
                        <p class="title-md text-black/75">Bastien Bartys</p>
                        <p class="body-sm text-black/25">Design Engineer</p>
                    </div>
                </div>
                <div class="flex flex-col gap-4 body-sm text-black/75">
                    <p>I bridge product, design and technology<br>
                        to turn complex problems into clear,<br>
                        usable digital products.</p>
                </div>
                <p class="label-sm text-black/25"><span class="md:hidden">Product</span> Strategy · UX/UI · Prototyping · Product Development</p>
            </div>
            <!-- Gradient -->
            <div class="relative flex aspect-video w-full shadow-child  md:aspect-auto md:col-span-3 md:p-8">
                <div class="relative flex w-full h-full items-end shadow-child text-[#F0F0F0]">
                    <HeroGradient />
                    <div class="z-10 flex flex-col w-full p-4 items-center">
                        <p class="label-lg font-bold">x5</p>
                    <p class="label-sm">Start-up Collabs.</p>
                    </div>
                    <div class="z-10 flex flex-col w-full p-4 items-center">
                        <p class="label-lg font-bold">3</p>
                        <p class="label-sm">Product Launches</p>
                    </div>
                </div>
            </div>
            <!-- Watchface -->
            <div class="absolute overflow-hidden top-[16px] right-[16px] flex flex-col gap-2 aspect-square w-[80px] md:relative md:w-full md:h-full md:p-8 md:top-0 md:aspect-auto md:right-0 md:items-center md:justify-center md:shadow-child">
                <ItemPastPresentFuture />
                <p class="hidden md:block label-sm text-black/25">Local Time</p>
            </div>
            <ItemGrid class="hidden col-span-1 md:block" />
        </div>
        <SectionSeparator />
    </div>
</template>