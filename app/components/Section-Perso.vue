<script setup lang="ts"></script>

<template>
    <div class="box-parent grid grid-cols-8 grid-rows-[auto_1fr]">
        <div class="col-span-8 flex flex-col p-4 items-center justify-center">
            <h3 class="">Because you scrolled all the way</h3>
        </div>
        <div class="col-span-4 box-child-md flex-col shadow-child">
            <div class="flex flex-col gap-1">
                <p class="title-lg text-black/75">My favorite reads</p>
                <p class="body-sm text-black/75">As of Q2 2026.</p>
            </div>
            <div class="box-child-md gap-1">
                <ItemBook></ItemBook>
                <ItemBook></ItemBook>
                <ItemBook></ItemBook>
                <ItemBook></ItemBook>
                <ItemBook></ItemBook>
            </div>
        </div> 
        <div class="col-span-4 box-child-md flex-col shadow-child">
            <div class="flex flex-col gap-1">
                <p class="title-lg text-black/75">A game you never heard of</p>
                <p class="body-sm text-black/75">Make your move.</p>
            </div>
        </div> 
    </div>
</template>