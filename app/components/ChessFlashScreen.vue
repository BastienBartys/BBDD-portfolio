<script setup lang="ts">
import { onBeforeMount, onMounted, onUnmounted, ref } from 'vue'

const RANKS = [8, 7, 6, 5, 4, 3, 2, 1] as const
const FILES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'] as const

const emit = defineEmits<{ done: [] }>()

const active = ref(true)
const playing = ref(false)
const exiting = ref(false)

const HOLD_MS = 900
const EXIT_MS = 550
const CELL_STAGGER_MS = 32
const CELL_TRANSITION_MS = 450
const MAX_TOTAL_MS = 4000

const maxCellDelay = 14 * CELL_STAGGER_MS
const introDurationMs = maxCellDelay + CELL_TRANSITION_MS + HOLD_MS

function isDark(rank: number, file: number) {
  return (rank + file) % 2 === 1
}

function cellDelay(rankIndex: number, fileIndex: number) {
  return (rankIndex + fileIndex) * CELL_STAGGER_MS
}

function labelDelay(index: number) {
  return index * 48
}

let exitTimer: ReturnType<typeof setTimeout>
let removeTimer: ReturnType<typeof setTimeout>
let failSafeTimer: ReturnType<typeof setTimeout>
let exitingStarted = false

function finishIntro() {
  if (exitingStarted) return
  exitingStarted = true
  exiting.value = true
  removeTimer = setTimeout(() => {
    active.value = false
    document.documentElement.classList.remove('chess-flash-lock')
    document.documentElement.style.overflow = ''
    emit('done')
  }, EXIT_MS)
}

function skip() {
  clearTimeout(exitTimer)
  finishIntro()
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') skip()
}

onBeforeMount(() => {
  document.documentElement.classList.add('chess-flash-lock')
  document.documentElement.style.overflow = 'hidden'
})

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  failSafeTimer = setTimeout(finishIntro, MAX_TOTAL_MS)

  if (reducedMotion) {
    playing.value = true
    exitTimer = setTimeout(finishIntro, 400)
    return
  }

  requestAnimationFrame(() => {
    playing.value = true
  })

  exitTimer = setTimeout(finishIntro, introDurationMs)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  clearTimeout(exitTimer)
  clearTimeout(removeTimer)
  clearTimeout(failSafeTimer)
  document.documentElement.classList.remove('chess-flash-lock')
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="active"
      class="chess-flash"
      :class="{ 'chess-flash--exit': exiting }"
      role="presentation"
      aria-hidden="true"
      @click="skip"
    >
      <div class="chess-flash__screen">
        <div class="chess-flash__rail chess-flash__rail--v">
          <div class="chess-flash__spacer" />
          <div
            v-for="(rank, i) in RANKS"
            :key="`l-${rank}`"
            class="chess-flash__box"
            :class="{ 'chess-flash__box--in': playing }"
            :style="{ transitionDelay: `${labelDelay(i)}ms` }"
          >
            <span class="chess-flash__label">{{ rank }}</span>
          </div>
          <div class="chess-flash__spacer" />
        </div>

        <div class="chess-flash__main">
          <div class="chess-flash__rail chess-flash__rail--h">
            <div
              v-for="(file, i) in FILES"
              :key="`t-${file}`"
              class="chess-flash__box"
              :class="{ 'chess-flash__box--in': playing }"
              :style="{ transitionDelay: `${labelDelay(i)}ms` }"
            >
              <span class="chess-flash__label chess-flash__label--flip">{{ file }}</span>
            </div>
          </div>

          <div class="chess-flash__board">
            <div class="chess-flash__areas">
              <div v-for="rank in 8" :key="`area-r-${rank}`" class="chess-flash__row">
                <div
                  v-for="file in 8"
                  :key="`area-${rank}-${file}`"
                  class="chess-flash__area"
                  :class="{
                    'chess-flash__area--dark': isDark(rank, file),
                    'chess-flash__area--in': playing,
                  }"
                  :style="{ transitionDelay: `${cellDelay(rank - 1, file - 1)}ms` }"
                />
              </div>
            </div>
            <div class="chess-flash__grids">
              <div v-for="rank in 8" :key="`grid-r-${rank}`" class="chess-flash__row">
                <div
                  v-for="file in 8"
                  :key="`grid-${rank}-${file}`"
                  class="chess-flash__cell"
                  :class="{ 'chess-flash__cell--in': playing }"
                  :style="{ transitionDelay: `${cellDelay(rank - 1, file - 1)}ms` }"
                />
              </div>
            </div>
          </div>

          <div class="chess-flash__rail chess-flash__rail--h">
            <div
              v-for="(file, i) in FILES"
              :key="`b-${file}`"
              class="chess-flash__box"
              :class="{ 'chess-flash__box--in': playing }"
              :style="{ transitionDelay: `${labelDelay(i)}ms` }"
            >
              <span class="chess-flash__label">{{ file }}</span>
            </div>
          </div>
        </div>

        <div class="chess-flash__rail chess-flash__rail--v">
          <div class="chess-flash__spacer" />
          <div
            v-for="(rank, i) in RANKS"
            :key="`r-${rank}`"
            class="chess-flash__box"
            :class="{ 'chess-flash__box--in': playing }"
            :style="{ transitionDelay: `${labelDelay(i)}ms` }"
          >
            <span class="chess-flash__label chess-flash__label--flip">{{ rank }}</span>
          </div>
          <div class="chess-flash__spacer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.chess-flash,
.chess-flash * {
  transition: none;
}

.chess-flash {
  position: fixed;
  inset: 0;
  z-index: 9999;
  cursor: pointer;
  background: radial-gradient(ellipse 100vw 100vh at 50% 15%, #f5f5f5 0%, #ebebeb 100%);
  opacity: 1;
  pointer-events: all;
}

.chess-flash--exit {
  opacity: 0;
  transition: opacity 0.55s cubic-bezier(0.4, 0, 0.2, 1);
}

.chess-flash__screen {
  display: flex;
  width: 100%;
  height: 100svh;
  overflow: clip;
}

.chess-flash__main {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-self: stretch;
  min-width: 0;
}

.chess-flash__rail--v {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.chess-flash__rail--h {
  display: flex;
  flex-direction: row;
  align-self: stretch;
  align-items: center;
  justify-content: center;
}

.chess-flash__spacer {
  flex: none;
  width: clamp(24px, 5vmin, 48px);
  height: clamp(24px, 5vmin, 48px);
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 10%);
}

.chess-flash__box {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  min-width: clamp(24px, 5vmin, 48px);
  min-height: clamp(24px, 5vmin, 48px);
  background-color: rgb(0 0 0 / 5%);
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 5%);
  opacity: 0;
  transform: scale(0.92);
}

.chess-flash__box--in {
  opacity: 1;
  transform: scale(1);
  transition:
    opacity 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.chess-flash__label {
  font-family: var(--font-sans, 'Instrument Sans', sans-serif);
  font-size: clamp(10px, 1.4vmin, 12px);
  line-height: 1.33;
  color: rgb(0 0 0 / 75%);
}

.chess-flash__label--flip {
  transform: rotate(180deg);
}

.chess-flash__board {
  position: relative;
  flex: 1;
  align-self: stretch;
  min-height: 0;
}

.chess-flash__areas,
.chess-flash__grids {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
}

.chess-flash__row {
  display: flex;
  flex: 1;
  width: 100%;
}

.chess-flash__grids {
  z-index: 2;
  pointer-events: none;
}

.chess-flash__area,
.chess-flash__cell {
  flex: 1;
  height: 100%;
}

.chess-flash__area {
  background: transparent;
  opacity: 0;
  transform: scale(0.88);
}

.chess-flash__area--dark {
  background: #252525;
}

.chess-flash__area--in {
  opacity: 1;
  transform: scale(1);
  transition:
    opacity 0.42s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
}

.chess-flash__cell {
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / 5%);
  opacity: 0;
  transform: scale(0.82);
}

.chess-flash__cell--in {
  opacity: 1;
  transform: scale(1);
  transition:
    opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

@media (prefers-reduced-motion: reduce) {
  .chess-flash__box,
  .chess-flash__area,
  .chess-flash__cell {
    opacity: 1;
    transform: none;
  }

  .chess-flash--exit {
    transition-duration: 0.01ms;
  }
}
</style>
