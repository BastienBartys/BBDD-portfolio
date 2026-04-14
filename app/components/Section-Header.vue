<script setup lang="ts"></script>

<template>
    <div class="box-parent grid grid-cols-8 h-[72px]">
        <!-- Logo div -->
        <div class="box-child-md flex col-span-4 justify-start items-center">
          <img src="/icons/logo.svg" class="size-[24px] opacity-75 hover:opacity-100"/>
          <p class="text-[18px] leading-[24px] text-black/75">Bastien B.</p>
          <p class="body-sm text-black/25">|</p>
          <p class="body-sm text-black/75">Product designer</p>
        </div>
        <!-- Contact div -->
        <div class="flex col-span-4 items-center align-end justify-end p-4 gap-2">
          <div class="flex p-2">
            <img src="/icons/linkedin.svg" class="size-[20px] opacity-75"/>
          </div>
          <div class="flex p-2">
            <img src="/icons/email.svg" class="size-[20px] opacity-75"/>
          </div>
          <item-button></item-button>
        </div>
    </div>
</template>