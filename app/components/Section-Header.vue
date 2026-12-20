<script setup lang="ts">
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { handoff, PILL_TOP, shouldCondense } from '~/utils/heroHeader'

// The homepage header. At the top of the page it is the head of the hero's left
// column: portrait and "Portfolio / Product Owner", with the nav on the same row
// (phones show the nav only once the pill is out); index.vue lays it over the hero
// card. Once it reaches the top of the viewport, the same bar is pinned there and
// condenses into a paper pill, and it unpins on the way back up. There is only ever
// one nav, so keyboard and screen reader users never meet duplicate links.
//
// The page is server-rendered in the strip state, so without JS the header simply
// scrolls away with the hero. Styles: "Homepage header" in main.css.
const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

const root = ref<HTMLElement | null>(null)
const bar = ref<HTMLElement | null>(null)
const condensed = ref(false)
// Off until the first observation, so a page loaded mid-scroll starts condensed
// without playing the morph.
const animated = ref(false)
// True while Flip moves things around: the strip's hairline waits for the bar to land.
const morphing = ref(false)

let observer: IntersectionObserver | null = null
let resizeObserver: ResizeObserver | null = null
let wide: MediaQueryList | null = null
let reducedMotion: MediaQueryList | null = null
let flip: gsap.core.Timeline | null = null

// What GSAP Flip tracks: the bar, and the pieces that move inside it.
const flipTargets = (el: HTMLElement) =>
  [el, ...el.querySelectorAll<HTMLElement>('.hero-header__brand, .hero-header__avatar, .hero-header__nav ul')]
const FLIP_PROPS = 'transform,translate,width,height,opacity'

const pillTop = () => (wide?.matches ? PILL_TOP.sm : PILL_TOP.base)

// The pinned bar keeps the strip's horizontal box, so pinning never moves it sideways.
function measure() {
  if (!root.value || !bar.value) return
  const { left, width } = root.value.getBoundingClientRect()
  bar.value.style.setProperty('--bar-x', `${left}px`)
  bar.value.style.setProperty('--bar-w', `${width}px`)
}

async function setCondensed(next: boolean, firstRun: boolean) {
  const el = bar.value
  if (!el || next === condensed.value) return
  const targets = flipTargets(el)
  const from = el.getBoundingClientRect().top
  // Read where everything is now (mid-animation included), then stop what runs.
  const state = Flip.getState(targets)
  flip?.kill()
  gsap.killTweensOf(targets)
  gsap.set(targets, { clearProps: FLIP_PROPS })
  morphing.value = false

  condensed.value = next
  await nextTick()
  if (firstRun || reducedMotion?.matches) return

  const to = el.getBoundingClientRect().top
  const move = handoff(from, to, Math.min(el.offsetHeight, state.elementStates[0]?.height ?? Infinity))
  if (move.kind === 'slide') {
    // FLIP: everything starts where it was and travels to its new place (the bar
    // resizes, the nav follows its right edge) while CSS morphs the paper.
    morphing.value = true
    flip = Flip.from(state, {
      targets,
      nested: true,
      duration: 0.55,
      ease: 'power3.inOut',
      onComplete: () => {
        gsap.set(targets, { clearProps: FLIP_PROPS })
        morphing.value = false
      },
    })
  } else if (next) {
    gsap.fromTo(el, { y: -(to + el.offsetHeight + 8) }, { y: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform' })
  } else {
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out', clearProps: 'opacity' })
  }
}

// Watch the strip's slot instead of listening to scroll: the observer reports only
// when its top edge crosses the line where the pill sits (rootMargin) or it leaves
// the viewport entirely.
function observe() {
  observer?.disconnect()
  if (!root.value) return
  let firstRun = true
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return
      setCondensed(shouldCondense(entry.boundingClientRect.top, pillTop()), firstRun)
      if (firstRun) requestAnimationFrame(() => (animated.value = true))
      firstRun = false
    },
    { rootMargin: `-${pillTop()}px 0px 0px 0px`, threshold: [0, 1] },
  )
  observer.observe(root.value)
}

onMounted(() => {
  gsap.registerPlugin(Flip)
  wide = window.matchMedia('(min-width: 640px)')
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  measure()
  observe()
  wide.addEventListener('change', observe)
  window.addEventListener('resize', measure, { passive: true })
  resizeObserver = new ResizeObserver(measure)
  if (root.value) resizeObserver.observe(root.value)
})

onUnmounted(() => {
  observer?.disconnect()
  resizeObserver?.disconnect()
  wide?.removeEventListener('change', observe)
  window.removeEventListener('resize', measure)
  flip?.kill()
  if (bar.value) gsap.killTweensOf(flipTargets(bar.value))
})
</script>

<template>
  <header
    ref="root"
    class="hero-header"
    :data-state="condensed ? 'pill' : 'strip'"
    :data-animated="animated || undefined"
    :data-morphing="morphing || undefined"
  >
    <div ref="bar" class="hero-header__bar">
      <a href="#hero" class="hero-header__brand" aria-label="Bastien Bartys, Product Owner portfolio: back to top">
        <span class="hero-header__avatar paper-frame">
          <img
            src="/images/profile_pic.png"
            alt=""
            width="48"
            height="48"
            class="size-full object-cover"
          />
        </span>
        <span class="hero-header__identity" aria-hidden="true">
          <span class="hero-header__identity-strip">
            <span class="eyebrow">Portfolio</span>
            <span class="font-sans text-[14px] leading-tight tracking-[-0.01em] text-ink/75">Product Owner</span>
          </span>
          <span class="hero-header__identity-pill font-serif text-[19px] leading-none tracking-[-0.01em] text-ink">Bastien Bartys</span>
        </span>
      </a>

      <nav aria-label="Main" class="hero-header__nav">
        <ul class="flex items-center gap-0.5">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href" class="hero-header__link">{{ link.label }}</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
