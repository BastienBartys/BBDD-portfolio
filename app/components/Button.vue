<template>
    <NuxtLink 
      :to="to"
      class="flex flex-none items-center gap-1 p-2 rounded-lg bg-white/40 shadow-button font-sans leading-[20px] text-black/60">
      <img :src="`/icons/${iconName}.svg`" :width="iconSize" :height="iconSize" alt="" />
      <p class="text-sm font-medium">{{ text }}</p>
    </NuxtLink>
  </template>
  
  <script setup lang="ts">
  interface Props {
    to?: string
    text?: string
    iconName?: string
    iconSize?: string
  }
  
  const props = withDefaults(defineProps<Props>(), {
    to: '/',
    text: 'Button',
    iconName: 'cv',
    iconSize: '20'
  })
  </script>