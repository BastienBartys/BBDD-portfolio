<template>
  <div class="box-parent flex items-center">
    <!-- Logo div -->
    <div class="w-full pr-auto shadow-child">
      <NuxtLink to="/" class="box-child-md flex flex-none w-fit justify-start items-center">
        <img src="/icons/logo.svg" class="size-[24px] opacity-75 hover:opacity-100"/>
        <p class="text-[18px] leading-[24px] text-black/75">Bastien Bartys</p>
        <p class="label-sm select-none text-black/25">|</p>
        <p class="body-sm text-black/75">Design Engineer</p>
      </NuxtLink>
    </div>
    <!-- About div -->
    <div class="flex h-[56px] aspect-square pt-1 shadow-child">
      <img src="/images/profile_pic_bg.png" class="aspect-square resize-none h-full opacity-75"/>
    </div>
  </div>
</template>