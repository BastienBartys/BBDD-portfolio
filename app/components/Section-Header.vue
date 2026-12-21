<script setup lang="ts">
import gsap from 'gsap'
import { heroVisibility, stripGone, stripLeftGoingDown } from '~/utils/heroHeader'

// The homepage header. At the top of the page it is the top strip of the hero card:
// portrait and "Bastien BARTYS / Product Owner" on the left, the nav on the right
// (phones show the nav only in the pill); index.vue lays it over the hero card.
// Scrolling down, the strip scrolls away with the card; once it is gone, the same bar
// drops in from above as a compact paper pill centred at the top. Scrolling back up,
// the pill slides up and out as soon as the hero's bottom edge is back in view, and
// the strip scrolls back in with the card. The same simple motion both ways, nothing
// changes shape on screen (utils/heroHeader.ts holds the rules). There is only ever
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

let stripObserver: IntersectionObserver | null = null
let heroObserver: IntersectionObserver | null = null
let tween: gsap.core.Tween | null = null
let reducedMotion: MediaQueryList | null = null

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
      { y: -(el.getBoundingClientRect().bottom + 8) },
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
    y: -(el.getBoundingClientRect().bottom + 8),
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

// Two observers instead of a scroll listener. The strip's slot: leaving the top of the
// viewport going down brings the pill; back in view docks it (a short scroll down and
// up again). The hero card: back in view docks the pill, gone above brings it.
function observe() {
  if (!root.value) return
  let prevBottom: number | null = null
  let stripFirstRun = true
  stripObserver = new IntersectionObserver(([entry]) => {
    if (!entry) return
    const bottom = entry.boundingClientRect.bottom
    if (!stripGone(bottom)) setCondensed(false, stripFirstRun)
    else if (stripLeftGoingDown(prevBottom, bottom)) setCondensed(true, stripFirstRun)
    prevBottom = bottom
    stripFirstRun = false
  })
  stripObserver.observe(root.value)

  const hero = document.getElementById('hero')
  if (!hero) return
  let heroFirstRun = true
  heroObserver = new IntersectionObserver(([entry]) => {
    if (!entry) return
    const action = heroVisibility(entry.isIntersecting, entry.boundingClientRect.bottom)
    // On load, an in-view hero leaves the decision to the strip observer.
    if (action === 'condense') setCondensed(true, heroFirstRun)
    else if (action === 'dock' && !heroFirstRun) setCondensed(false, false)
    heroFirstRun = false
  })
  heroObserver.observe(hero)
}

onMounted(() => {
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  observe()
})

onUnmounted(() => {
  stripObserver?.disconnect()
  heroObserver?.disconnect()
  tween?.kill()
})
</script>

<template>
  <header
    ref="root"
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
            <span class="font-serif text-[18px] leading-6 text-ink/90">Bastien BARTYS</span>
            <span class="font-sans text-[11px] font-medium uppercase leading-4 tracking-[0.08em] text-ink/45">Product Owner</span>
          </span>
          <span class="hero-header__identity-pill font-serif text-[18px] leading-6 text-ink/90">Bastien BARTYS</span>
        </span>
      </a>

      <nav aria-label="Main" class="hero-header__nav">
        <ul class="flex items-center">
          <li v-for="link in links" :key="link.href">
            <a :href="link.href" class="hero-header__link">{{ link.label }}</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
