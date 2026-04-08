<script setup lang="ts"></script>

<template>
    <div class="col-span-6 row-span-2 grid grid-cols-6 shadow-child">
        <img src="/images/3dshader1.png" alt="Project thumbnail" class="col-span-2 w-full h-full object-cover shadow-child"/>
        <!-- content wrapper -->
        <div class="col-span-4 flex flex-col p-8 shadow-child">
            <!-- head wrapper -->
            <div class="flex flex-col gap-2">
                <h3>Project Title</h3>
                <div class="flex w-fit px-4 py-2 rounded-full bg-black">
                    <label-sm class="text-white/75">Project origin and date</label-sm>
                </div>
            </div>
            <!-- separator -->
            <div class="flex flex-grow min-h-[32px]"></div>
            <!-- text wrapper -->
            <div class="flex flex-col gap-2">
                <body-md class="text-black/75">This is the description text of the project.</body-md>
                <link-sm class="text-black/75">This is the description text of the project.</link-sm>
            </div>
        </div>
    </div>
</template>