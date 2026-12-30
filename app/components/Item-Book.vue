<script setup lang="ts">
interface Props {
  bookImage?: string
}

const props = withDefaults(defineProps<Props>(), {
  bookImage: '/images/alt.jpg',
})
</script>

<template>
  <div class="relative overflow-hidden shadow-book rounded-xs">
    <img
      :src="props.bookImage"
      alt=""
      class="absolute inset-0 w-full h-full object-cover"
    />
    <div class="absolute flex left-0 w-1/8 h-full">
      <div class="w-2/25 bg-linear-to-l from-black/40 to-black/20 mix-blend-plus-darker"></div>
      <div class="w-10/25 bg-linear-to-l from-black/20 to-black/0"></div>
      <div class="w-13/25 bg-linear-to-r from-white/50 to-white/0"></div>
      <div class="absolute left-1/25 z-10 h-full w-4/25 bg-linear-to-l from-white/0 to-white/50"></div>
    </div>
  </div>
</template>
