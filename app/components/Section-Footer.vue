<script setup lang="ts"></script>

<template>
    <div class="box-parent grid grid-cols-8 h-auto md:h-[72px]">
        <!-- logo div -->
        <div class="box-child-md flex col-span-6 justify-start items-center md:col-span-3">
          <img src="/icons/logo.svg" class="size-[24px] opacity-75 hover:opacity-100"/>
          <p class="text-[18px] leading-[24px] text-black/75">Bastien B.</p>
          <p class="body-sm text-black/25">|</p>
          <p class="body-sm text-black/75">Product designer</p>
        </div>
        <!-- to top div -->
        <div class="col-span-2 flex items-center justify-center md:col-span-2">
            <div class="flex rounded-sm gap-1 p-2 bg-button shadow-button">
                <p class="label-sm text-black/75">back to top</p>
                <p class="label-sm text-black/75">␣</p>
            </div>
        </div>
        <!-- contact div -->
        <div class="col-span-8 row-start-1 flex items-center align-end justify-center p-4 gap-2 md:col-span-3 md:row-start-auto md:justify-end">
            <p class="link-sm">e-mail</p>
            <p class="label-sm text-black/25">|</p>
            <p class="link-sm">linkedin</p>
            <p class="label-sm text-black/25">|</p>
            <p class="link-sm">download my cv</p>
        </div>
    </div>
</template>