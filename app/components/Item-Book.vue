<template>
  <div class="absolute flex inset-x-0 justify-center top-[68px] bottom-[32px] rounded-xs">
    <div
    class="relative overflow-hidden rounded-xs flex inset aspect-18/25 bg-cover shadow-book"
    :style="bookStyle"
    >
      <div class="absolute flex left-0 w-1/8 h-full">
        <div class="w-2/25 bg-linear-to-l from-black/40 to-black/20 mix-blend-plus-darker"></div>
        <div class="w-10/25 bg-linear-to-l from-black/20 to-black/0"></div>
        <div class="w-13/25 bg-linear-to-r from-white/50 to-white/0"></div>
        <div class="absolute left-1/25 z-10 h-full w-4/25 bg-linear-to-l from-white/0 to-white/50"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  imageUrl?: string
}

const props = withDefaults(defineProps<Props>(), {
  imageUrl: '/images/books/fengshui.jpg'
})

const bookStyle = computed(() => ({
  backgroundImage: `url(${props.imageUrl})`
}))
</script>