<script setup lang="ts">
import gsap from 'gsap'
import { Flip } from 'gsap/Flip'
import { condenseLine, crossedDown, handoff, heroVisibility, PILL_TOP, shouldCondense } from '~/utils/heroHeader'

// The homepage header. At the top of the page it is the top strip of the hero card:
// portrait and "Bastien BARTYS / Product Owner" on the left, the nav on the right
// (phones show the nav only once the pill is out); index.vue lays it over the hero
// card. Scrolling down, once half the strip has passed the top, the same bar detaches
// into a compact paper pill centred at the top. Scrolling back up, the pill leaves as
// soon as the hero's bottom edge is back in view, and the strip simply scrolls in with
// the card (utils/heroHeader.ts holds these rules). There is only ever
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

let observer: IntersectionObserver | null = null
let heroObserver: IntersectionObserver | null = null
// The pill sliding out before the bar docks into an off-screen slot.
let exitTween: gsap.core.Tween | null = null
let wide: MediaQueryList | null = null
let reducedMotion: MediaQueryList | null = null
let flip: gsap.core.Timeline | null = null

// What GSAP Flip tracks: the bar, and the pieces that move inside it.
const flipTargets = (el: HTMLElement) =>
  [el, ...el.querySelectorAll<HTMLElement>('.hero-header__brand, .hero-header__avatar, .hero-header__nav ul')]
const FLIP_PROPS = 'transform,translate,width,height,opacity'

const pillTop = () => (wide?.matches ? PILL_TOP.sm : PILL_TOP.base)

async function setCondensed(next: boolean, firstRun: boolean) {
  const el = bar.value
  if (!el) return
  if (exitTween) {
    // Already leaving to dock: let it finish, or cancel it if the pill is wanted again.
    if (!next) return
    exitTween.kill()
    exitTween = null
    gsap.set(el, { clearProps: 'transform,opacity' })
  }
  if (next === condensed.value) return

  // Docking while the strip's slot is above the viewport: there is nothing to travel
  // to, so the pill slides up and out first, then the bar quietly takes its slot.
  const slot = root.value?.getBoundingClientRect()
  if (!next && !firstRun && slot && slot.bottom <= 0 && !reducedMotion?.matches) {
    exitTween = gsap.to(el, {
      y: -(el.getBoundingClientRect().bottom + 8),
      opacity: 0,
      duration: 0.15,
      ease: 'power2.in',
      onComplete: () => {
        exitTween = null
        condensed.value = false
        gsap.set(el, { clearProps: 'transform,opacity' })
      },
    })
    return
  }
  const targets = flipTargets(el)
  const from = el.getBoundingClientRect().top
  // Read where everything is now (mid-animation included), then stop what runs.
  const state = Flip.getState(targets)
  flip?.kill()
  gsap.killTweensOf(targets)
  gsap.set(targets, { clearProps: FLIP_PROPS })

  condensed.value = next
  await nextTick()
  if (firstRun || reducedMotion?.matches) return

  const to = el.getBoundingClientRect().top
  const move = handoff(from, to, Math.min(el.offsetHeight, state.elementStates[0]?.height ?? Infinity))
  if (move.kind === 'slide') {
    // FLIP: everything starts where it was and travels to its new place (the bar
    // resizes, the nav follows its right edge) while CSS morphs the paper.
    flip = Flip.from(state, {
      targets,
      nested: true,
      // Docking (scrolling back up) is quick, so the bar keeps up with the page.
      duration: next ? 0.55 : 0.25,
      ease: next ? 'power3.inOut' : 'power3.out',
      onComplete: () => gsap.set(targets, { clearProps: FLIP_PROPS }),
    })
  } else if (next) {
    gsap.fromTo(el, { y: -(to + el.offsetHeight + 8) }, { y: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform' })
  } else {
    gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: 'power1.out', clearProps: 'opacity' })
  }
}

// Watch the strip's slot instead of listening to scroll: the observer reports only
// when its top edge crosses the switch line (condenseLine, set as the root's top
// margin: above the viewport's edge, hence a positive margin) or it leaves the
// viewport entirely.
//
// A second observer watches the hero card itself: back in view docks the bar, gone
// above the viewport brings the pill.
function observe() {
  observer?.disconnect()
  heroObserver?.disconnect()
  if (!root.value) return
  const height = root.value.offsetHeight
  const line = condenseLine(pillTop(), height)
  let prevTop: number | null = null
  let firstRun = true
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry) return
      const top = entry.boundingClientRect.top
      if (!shouldCondense(top, pillTop(), height)) setCondensed(false, firstRun)
      else if (crossedDown(prevTop, top, pillTop(), height)) setCondensed(true, firstRun)
      prevTop = top
      if (firstRun) requestAnimationFrame(() => (animated.value = true))
      firstRun = false
    },
    { rootMargin: `${-line}px 0px 0px 0px`, threshold: [0, 1] },
  )
  observer.observe(root.value)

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
  gsap.registerPlugin(Flip)
  wide = window.matchMedia('(min-width: 640px)')
  reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  observe()
  wide.addEventListener('change', observe)
})

onUnmounted(() => {
  observer?.disconnect()
  heroObserver?.disconnect()
  wide?.removeEventListener('change', observe)
  exitTween?.kill()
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
