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
       the nav, across the full width. The card's content starts below its hairline.
       Stacked (under lg): text, gradient, buttons. Wide: text and buttons on the left,
       the gradient on the right. Values: the Figma hero frames (desktop and mobile). -->
  <section id="hero" aria-labelledby="hero-title" class="hero-card paper-card-raised overflow-hidden">
    <div class="hairline-t grid grid-cols-1 lg:min-h-[650px] lg:grid-cols-12 lg:grid-rows-[1fr_auto]">
      <!-- Positioning -->
      <div class="flex min-w-0 flex-col justify-center gap-8 p-8 lg:col-span-7 lg:row-start-1 lg:py-4">
        <h1 id="hero-title" class="font-serif text-[clamp(32px,10vw,48px)] font-normal leading-none text-ink lg:text-[clamp(48px,6.2vw,80px)]">
          From user needs<br>
          to <span class="italic text-accent">valuable products.</span>
        </h1>
        <div class="flex flex-col gap-8 lg:gap-4">
          <!-- Skills: an endless marquee running edge to edge on phones and tablets
               (the second copy is only there to close the loop), a plain list on wide
               screens. -->
          <div class="hero-skills -mx-8 lg:mx-0">
            <div class="hero-skills__track">
              <ul class="hero-skills__group" aria-label="Skills">
                <li v-for="skill in skills" :key="skill" class="chip">{{ skill }}</li>
              </ul>
              <ul class="hero-skills__group" aria-hidden="true">
                <li v-for="skill in skills" :key="skill" class="chip">{{ skill }}</li>
              </ul>
            </div>
          </div>
          <p class="font-sans text-[20px] leading-[30px] tracking-[-0.012em] text-ink/70 lg:max-w-[420px]">
            I transform user needs into delivered products:<br class="hidden lg:inline">
            research, prioritization, specifications,<br class="hidden lg:inline">
            and prototypes.
          </p>
        </div>
      </div>

      <!-- Live gradient, edge to edge (the card's rounded corners clip it), with the
           local time at the top and the stats at the bottom. -->
      <div class="relative flex h-[345px] flex-col justify-between gap-4 p-4 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:h-auto">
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
            class="flex flex-col-reverse gap-2 rounded-[16px] bg-white/14 p-4 text-white ring-1 ring-white/30 ring-inset backdrop-blur-[12px] lg:gap-1"
          >
            <dt class="font-sans text-[13px] leading-[16.25px] tracking-[-0.005em] text-white/85">{{ stat.label }}</dt>
            <dd class="font-serif text-[60px] leading-[54px] tracking-[0.05em]">{{ stat.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="hairline-t flex flex-wrap items-center gap-2 p-4 lg:col-span-7 lg:row-start-2 lg:gap-2.5 lg:pr-8">
        <a href="#work" class="group btn btn-primary">
          Selected work <span class="arrow-nudge rotate-90" aria-hidden="true">→</span>
        </a>
        <a href="#contact" class="btn btn-paper">Get in touch</a>
      </div>
    </div>
  </section>
</template>
