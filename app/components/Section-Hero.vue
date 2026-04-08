<script setup lang="ts"></script>

<template>
    <div class="box-parent h-[60vh] min-h-[440px]">
        <!-- Text div -->
        <div class="box-child bg-bg flex-col shadow-child col-span-2">
            <h1>I design products that drive <span class="text-primary">measurable business outcomes</span>.</h1>
            <body-sm class="text-black/75">Product designer with a background in art direction and business.</body-sm>
            <div class="flex flex-col gap-1 mt-auto">
                <div class="flex gap-2">
                    <body class="">
                        Currently in 
                        <span class="italic">Piacenza, Italy</span>
                    </body>
                </div>
                <label-sm class="text-black/50">Website  2026 — by Bastien & Matéo</label-sm>
            </div>
        </div>
        <!-- Gradient div -->
        <div class="box-child flex-col col-span-4 bg-local-gradient shadow-child">
        </div>
        <!-- Watchface div -->
        <div class="box-child flex-col col-span-2 items-center justify-center shadow-child">
            <div class="flex w-[50%] aspect-square rounded-full p-4 border border-[#E0E0E0] bg-bg"></div>
            <label-sm class="text-black/50">Local time</label-sm>
        </div>
    </div>
</template>