<script setup lang="ts">
import gsap from 'gsap'
import { heroVisibility } from '~/utils/heroHeader'

// The homepage header. At the top of the page it is the top strip of the hero card:
// portrait and "Bastien BARTYS / Product Owner" on the left, the nav on the right
// (phones show the nav only in the pill); index.vue lays it over the hero card.
// The strip scrolls away with the card. Once the whole hero has left the viewport,
// the same bar drops in from above as a compact paper pill centred at the top (on
// phones it rises from below, docked at the bottom); as soon as the hero's bottom
// edge is back in view, the pill slides back out and the strip
// scrolls back in with the card. One rule both ways, nothing changes shape on screen
// (utils/heroHeader.ts). There is only ever
// one nav, so keyboard and screen reader users never meet duplicate links.
//
// The page is server-rendered in the strip state, so without JS the header simply
// scrolls away with the hero. Styles: "Homepage header" in main.css.
const links = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

const bar = ref<HTMLElement | null>(null)
const condensed = ref(false)

let heroObserver: IntersectionObserver | null = null
let tween: gsap.core.Tween | null = null
let reducedMotion: MediaQueryList | null = null

// How far the pill moves to leave the screen: up past the top edge, or, for the
// phone pill docked at the bottom, down past the bottom edge.
function offscreenOffset(el: HTMLElement) {
  const rect = el.getBoundingClientRect()
  return rect.top > window.innerHeight / 2 ? window.innerHeight - rect.top + 8 : -(rect.bottom + 8)
}

// `instant`: the first observation (page loaded mid-scroll) and reduced motion.
async function setCondensed(next: boolean, instant: boolean) {
  const el = bar.value
  if (!el) return
  if (tween) {
    tween.kill()
    tween = null
    gsap.set(el, { clearProps: 'transform,opacity' })
  }
  if (next === condensed.value) return
  const animate = !instant && !reducedMotion?.matches

  if (next) {
    // Drop in from just above the viewport.
    condensed.value = true
    if (!animate) return
    await nextTick()
    tween = gsap.fromTo(
      el,
      { y: offscreenOffset(el) },
      { y: 0, duration: 0.3, ease: 'power3.out', clearProps: 'transform', onComplete: () => (tween = null) },
    )
    return
  }

  if (!animate) {
    condensed.value = false
    return
  }
  // Slide up and out, then the bar takes its place back in the card.
  tween = gsap.to(el, {
    y: offscreenOffset(el),
    opacity: 0,
    duration: 0.15,
    ease: 'power2.in',
    onComplete: () => {
      tween = null
      condensed.value = false
      gsap.set(el, { clearProps: 'transform,opacity' })
    },
  })
}

// An observer on the hero card instead of a scroll listener: it reports only when the
// card enters or leaves the viewport.
function observe() {
  const hero = document.getElementById('hero')
  if (!hero) return
  let firstRun = true
  heroObserver = new IntersectionObserver(([entry]) => {
    if (!entry) return
    const action = heroVisibility(entry.isIntersecting, entry.boundingClientRect.bottom)
    // The first report (page loaded mid-scroll) switches without animating.
    if (action) setCondensed(action === 'condense', firstRun)
    firstRun = false
  })
  heroObserver.observe(hero)
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  observe()
})

onUnmounted(() => {
  heroObserver?.disconnect()
  tween?.kill()
})
</script>

<template>
  <header
    class="hero-header"
    :data-state="condensed ? 'pill' : 'strip'"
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
            <span class="font-serif text-[20px] leading-none text-ink/90 sm:text-[18px] sm:leading-6">Bastien BARTYS</span>
            <span class="font-sans text-[12px] font-medium uppercase leading-none tracking-[0.08em] text-ink/45 sm:text-[11px] sm:leading-4">Product Owner</span>
          </span>
          <span class="hero-header__identity-pill font-serif text-[20px] leading-none text-ink/90">Bastien BARTYS</span>
        </span>
      </a>

      <nav aria-label="Main" class="hero-header__nav">
        <ul class="flex items-center">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href" class="hero-header__link">{{ link.label }}</a>
          </li>
        </ul>
      </nav>

      <!-- Phones, strip only: the nav waits for the pill, so the strip carries the
           call to action instead (the Figma mobile frame). -->
      <a href="#contact" class="hero-header__cta btn btn-paper">Get in touch</a>
    </div>
  </header>
</template>
