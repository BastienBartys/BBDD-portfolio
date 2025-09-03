<script lang="ts" setup></script>
<template>
  <div class="flex flex-col gap-8 m-4">
    <div class="flex justify-between items-center">
      <div class="flex gap-3 items-center">
        <NuxtLink to="/" class="text-2xl font-bold">ALICE</NuxtLink>
        <span class="text-xl">/</span>
        <div class="flex items-center gap-1">
          <div class="size-5 rounded-full bg-gradient-to-tr from-blue-400 via-purple-400 to-pink-400"></div>
          <p class="font-medium">Mateleo</p>
        </div>
        <span class="text-xl">/</span>
        <div>Browse Chats</div>
        <span class="text-xl">/</span>
        <span class="text-2xl">+</span>
      </div>
      <UColorModeButton size="xl" variant="outline" />
    </div>
    <slot></slot>
  </div>
</template>
