<script setup lang="ts">
import ItemStar from './Item-Star.vue';

</script>

<template>
    <div class="box-parent flex flex-col p-8 gap-4">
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
            <p>I'm a Design Engineer with a background<br>
                in art direction and entrepreneurship.</p>
            <p>I help teams transform complex<br>
                problems into clear digital products.</p>
        </div>
        
        <div class="relative flex aspect-video w-full items-end shadow-child text-[#F0F0F0]">
            <HeroGradient />
            <div class="z-10 flex flex-col w-full p-4 items-center">
                <p class="label-lg text-[#F0F0F0] font-bold">x5</p>
                <p class="label-sm text-[#F0F0F0]">Start-up Collabs.</p>
            </div>
            <div class="z-10 flex flex-col w-full p-4 items-center">
                <p class="label-lg text-[#F0F0F0] font-bold">3</p>
                <p class="label-sm text-[#F0F0F0]">Product Launches</p>
            </div>
        </div>
        <!-- Watchface wrapper -->
        <div class="absolute top-4 right-4 flex aspect-square w-[80px] rounded-[999px]">
            <ItemPastPresentFuture></ItemPastPresentFuture>
        </div>
    </div>
</template>