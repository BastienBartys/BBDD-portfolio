<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'

const minuteRotation = ref(0)
const hourRotation = ref(0)
const animated = ref(false)

function updateClock() {
  const now = new Date()

  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Europe/Paris',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: false
  }).formatToParts(now)

  const part = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find(p => p.type === type)?.value ?? 0)
  const h = part('hour')
  const m = part('minute')
  const s = part('second')

  const minutes = m + s / 60
  const hours = (h % 12) + m / 60

  minuteRotation.value = minutes * 6
  hourRotation.value = hours * 30
}

let interval: ReturnType<typeof setInterval>

onMounted(async () => {
  await nextTick()
  setTimeout(() => {
    animated.value = true
    updateClock()
    interval = setInterval(updateClock, 2500)
  }, 50)
})

onUnmounted(() => clearInterval(interval))
</script>

<template>
  <div class="box-watchface flex p-[9%] w-full aspect-square rounded-full" aria-hidden="true">
      <div class="relative w-full h-full rounded-full bg-[#0A0A0A] border border-[#050505]">
          <img
alt=""
            src="/watchfaces/pastpresentfuture/Hours.svg"
            class="absolute w-[93.6%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            :style="{ transform: `rotate(-${hourRotation}deg)`, transition: animated ? 'transform 2.5s cubic-bezier(0.1, 0, 0.1, 1)' : 'none' }"/>
          <img
alt=""
            src="/watchfaces/pastpresentfuture/Minutes.svg"
            class="absolute w-[69%] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            :style="{ transform: `rotate(-${minuteRotation}deg)`, transition: animated ? 'transform 2.5s cubic-bezier(0, 1, 0, 1)' : 'none' }"/>
          <img
alt=""
            src="/watchfaces/pastpresentfuture/Frontground.svg"
            class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"/>
      </div>
  </div>
</template>