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
  <!-- The top strip of the card (--hero-header-h) is left free for <SectionHeader>,
       which index.vue lays over it: portrait, "Bastien BARTYS / Product Owner" and
       the nav, across the full width. The card's content starts below its hairline. -->
  <section id="hero" aria-labelledby="hero-title" class="hero-card paper-card-raised overflow-hidden">
    <div class="hairline-t grid lg:min-h-[650px] lg:grid-cols-12">
      <!-- Positioning -->
      <div class="flex flex-col lg:col-span-7">
        <div class="flex flex-1 flex-col justify-center gap-8 px-5 py-10 sm:px-8 sm:py-14 lg:py-4">
          <h1 id="hero-title" class="font-serif text-[clamp(44px,6.2vw,80px)] font-normal leading-none text-ink">
            From user needs<br>
            to <span class="italic text-accent">valuable products.</span>
          </h1>
          <div class="flex flex-col gap-4">
            <ul class="flex flex-wrap gap-2" aria-label="Skills">
              <li v-for="skill in skills" :key="skill" class="chip">{{ skill }}</li>
            </ul>
            <p class="max-w-[420px] font-sans text-[18px] leading-[28px] tracking-[-0.012em] text-ink/70 sm:text-[20px] sm:leading-[30px]">
              I transform user needs into delivered products:<br class="hidden sm:inline">
              research, prioritization, specifications,<br class="hidden sm:inline">
              and prototypes.
            </p>
          </div>
        </div>

        <div class="hairline-t flex flex-wrap items-center gap-2.5 py-4 pl-4 pr-8">
          <a href="#work" class="group btn btn-primary">
            Selected work <span class="arrow-nudge rotate-90" aria-hidden="true">→</span>
          </a>
          <a href="#contact" class="btn btn-paper">Get in touch</a>
        </div>
      </div>

      <!-- Live gradient, edge to edge (the card's rounded corners clip it), with the
           local time at the top and the stats at the bottom. -->
      <div class="relative flex aspect-[4/5] flex-col justify-between gap-4 p-4 min-[480px]:aspect-[4/3] lg:col-span-5 lg:aspect-auto">
        <HeroGradient />

        <div class="relative z-[1] flex items-center gap-3 self-end rounded-[16px] bg-paper/95 py-2 pl-2 pr-4 shadow-card backdrop-blur-md">
          <div class="w-14 shrink-0">
            <ItemPastPresentFuture />
          </div>
          <div class="flex flex-col">
            <span class="font-sans text-[11px] font-medium uppercase leading-4 tracking-[0.08em] text-ink/45">Local time</span>
            <span class="font-sans text-[15px] font-medium leading-[22px] tabular-nums text-ink">
              <time>{{ localTime }}</time>
              <span class="font-normal text-ink/45"> · Paris</span>
            </span>
          </div>
        </div>

        <dl class="relative z-[1] grid grid-cols-2 gap-4">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="flex flex-col-reverse gap-1 rounded-[16px] bg-white/14 p-4 text-white ring-1 ring-white/30 ring-inset backdrop-blur-[12px]"
          >
            <dt class="font-sans text-[13px] leading-[16.25px] tracking-[-0.005em] text-white/85">{{ stat.label }}</dt>
            <dd class="font-serif text-[48px] leading-[0.9] tracking-[0.05em] sm:text-[60px]">{{ stat.value }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
