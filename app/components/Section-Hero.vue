<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const stats = [
  { value: 'x5', label: 'Start-up Collabs.' },
  { value: '3', label: 'Product Launches' },
]

const skills = ['Product Strategy', 'UX/UI', 'Prototyping', 'Product Development']

// Local time in Paris, next to the watchface. Set after mount only, so the server
// render and hydration agree; the placeholder keeps the same width (tabular digits).
const localTime = ref('--:--')
const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Paris',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})
let timer: ReturnType<typeof setInterval> | undefined

function tick() {
  localTime.value = formatter.format(new Date())
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 15_000)
})
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section id="hero" aria-labelledby="hero-title" class="paper-card-raised overflow-hidden">
    <div class="grid lg:grid-cols-12">
      <!-- Identity and positioning. Its head (portrait, "Bastien Bartys / Product Owner",
           nav) is <SectionHeader>: index.vue lays it over the space .hero-intro
           leaves free at the top, above the hairline (main.css). -->
      <div class="hero-intro flex flex-col lg:col-span-7 lg:min-h-[640px]">
        <div class="hairline-t flex flex-1 flex-col justify-center gap-7 px-5 pb-10 pt-(--intro-gap) sm:px-8 sm:pb-12 lg:px-10">
          <h1 id="hero-title" class="display-2xl max-w-[13ch] text-[clamp(44px,6.4vw,88px)] leading-[0.95] text-balance">
            From user needs to <span class="italic text-accent">valuable products.</span>
          </h1>
          <p class="text-lead max-w-[36ch] text-pretty">
            Research, prioritization, specifications and prototypes: I turn what users need into products teams can ship.
          </p>
          <ul class="flex flex-wrap gap-1.5" aria-label="Skills">
            <li v-for="skill in skills" :key="skill" class="chip">{{ skill }}</li>
          </ul>
        </div>

        <div class="hairline-t flex flex-wrap items-center gap-2.5 px-5 py-4 sm:px-8 sm:py-5 lg:px-10">
          <a href="#work" class="group btn btn-primary">
            Selected work <span class="arrow-nudge rotate-90" aria-hidden="true">→</span>
          </a>
          <a href="#contact" class="btn btn-paper">Get in touch</a>
        </div>
      </div>

      <!-- Live gradient, edge to edge: the card's rounded corners clip it. Stats and
           local time float over it. -->
      <div class="relative aspect-[4/5] w-full min-[480px]:aspect-[4/3] lg:col-span-5 lg:aspect-auto lg:min-h-full">
        <HeroGradient />
        <div class="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/35 via-black/0 to-black/0" aria-hidden="true" />

        <!-- Local time instrument -->
        <div class="absolute right-3 top-3 z-[3] flex items-center gap-3 rounded-[18px] bg-paper/90 p-2 pr-4 shadow-card backdrop-blur-md sm:right-4 sm:top-4">
          <div class="w-12 shrink-0 sm:w-14">
            <ItemPastPresentFuture />
          </div>
          <div class="flex flex-col">
            <span class="eyebrow">Local time</span>
            <span class="font-sans text-[15px] font-medium tabular-nums tracking-[-0.01em] text-ink">
              <time>{{ localTime }}</time>
              <span class="font-normal text-ink/45"> · Paris</span>
            </span>
          </div>
        </div>

        <!-- Stats -->
        <dl class="absolute inset-x-3 bottom-3 z-[3] grid grid-cols-2 gap-2 sm:inset-x-4 sm:bottom-4 sm:gap-3">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="flex flex-col-reverse gap-1 rounded-[16px] bg-white/14 p-4 text-white ring-1 ring-white/30 ring-inset backdrop-blur-md sm:p-5"
          >
            <dt class="font-sans text-[13px] leading-tight tracking-[-0.005em] text-white/85">{{ stat.label }}</dt>
            <dd class="font-serif text-[48px] leading-[0.9] tracking-[-0.03em] sm:text-[60px]">{{ stat.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
