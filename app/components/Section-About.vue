<script setup lang="ts">
import { nextTick, ref } from 'vue'

type AboutTab = 'about' | 'resume' | 'principles' | 'reading'

const tabs: { id: AboutTab; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'principles', label: 'Principles' },
  { id: 'reading', label: 'Reading' },
]

const activeTab = ref<AboutTab>('about')
const tabButtons = ref<HTMLButtonElement[]>([])

// WAI-ARIA tabs: arrow keys, Home and End move between tabs and select them. The
// listener sits on the tab list itself, not the page (see tests/keyboard.test.ts).
async function onTabKeydown(event: KeyboardEvent) {
  const current = tabs.findIndex((tab) => tab.id === activeTab.value)
  const last = tabs.length - 1
  const next = {
    ArrowRight: current === last ? 0 : current + 1,
    ArrowLeft: current === 0 ? last : current - 1,
    Home: 0,
    End: last,
  }[event.key]
  if (next === undefined) return

  event.preventDefault()
  activeTab.value = tabs[next]!.id
  await nextTick()
  tabButtons.value[next]?.focus()
}

const aboutBlocks = [
  {
    label: 'Complex Systems',
    lead: 'I’m drawn to complex systems — ',
    strong: 'products where understanding the problem is as important as designing the solution',
    rest: '. From fashion logistics to remote collaboration and emergency healthcare, my work focuses on making difficult workflows easier to understand and use.',
  },
  {
    label: 'Design Principles',
    lead: 'I believe good design starts with intention. Before creating interfaces, I like to question assumptions, understand the people involved, and define the right problems to solve. The goal is not to simplify everything, but to create products that ',
    strong: 'absorb complexity instead of exposing it',
    rest: '.',
  },
  {
    label: 'Looking For',
    lead: 'I’m currently looking to work with teams building ambitious ',
    strong: 'products where design has a real influence',
    rest: ' on strategy, user experience and the direction of the product.',
  },
]

const experience = [
  {
    title: 'Co-founder & CPO',
    detail: 'ARMoni · 2024–2025',
    image: '/images/alt.jpg',
  },
  {
    title: 'Product Designer',
    detail: 'Holoffice · 2021–2024',
    image: '/images/alt.jpg',
  },
  {
    title: 'Product Design Consultant',
    detail: 'Sève · 2021–2023',
    image: '/images/alt.jpg',
  },
  {
    title: 'Brand & E-commerce Designer',
    detail: 'Debby Drago · 2022–Present',
    image: '/images/alt.jpg',
  },
]

const education = [
  {
    title: 'Master — Entrepreneurship',
    detail: 'HEC Paris',
    image: '/images/alt.jpg',
  },
  {
    title: 'Bachelor — Digital Design',
    detail: 'e-artsup',
    image: '/images/alt.jpg',
  },
]

const skills = [
  'Product Strategy',
  'UX Design',
  'Visual Design',
  'Design Systems',
  'Figma',
  'Prototyping',
]

const principles = [
  { numeral: 'I', title: 'Beauty Comes From Intention.', line: 'Nothing beautiful is there by accident.' },
  { numeral: 'II', title: 'Start Small, But Start.', line: 'A small step today beats a perfect plan tomorrow.' },
  { numeral: 'III', title: 'Never Be Cynical.', line: 'Don’t be clever about why things fail. Be the one trying.' },
  { numeral: 'IV', title: 'Justify the Obvious.', line: 'If it’s obvious, it should be easy to explain.' },
]

const readings = [
  {
    title: 'Zero to One',
    summary: 'On building things that haven’t been built before.',
    note: 'Sobering. Useful when the temptation is to over-design.',
    rating: '5/5',
    image: 'images/books/ZeroToOne.jpg',
  },
  {
    title: 'The Design of Everyday Things',
    summary: 'A foundation for how people actually use objects.',
    note: 'Still the clearest case for affordances and feedback.',
    rating: '5/5',
    image: 'images/books/TheDesignOfEverydayThings.jpg',
  },
  {
    title: 'Feng Shui Modern',
    summary: 'Spatial storytelling applied to living environments.',
    note: 'Unexpectedly useful for UX narrative and atmosphere.',
    rating: '4/5',
    image: 'images/books/FengShuiModern.jpg',
  },
  {
    title: 'Talking to Strangers',
    summary: 'On misreading people and systems of trust.',
    note: 'Outdated in places, but the framing still lands.',
    rating: '3/5',
    image: 'images/books/TalkingToStrangers.jpg',
  },
]

/** "4/5" → 4, for the rating dots. */
function ratingValue(rating: string) {
  return Number(rating.split('/')[0]) || 0
}
</script>

<template>
  <section id="about" aria-labelledby="about-title" class="flex flex-col gap-8">
    <ItemSectionHeading eyebrow="About" title="More Information" heading-id="about-title" />

    <div data-reveal class="paper-card flex flex-col overflow-hidden rounded-[32px] border border-hairline-strong">
      <!-- Tab nav: a strip across the top of the card, the selected tab a paper pill -->
      <div class="overflow-x-auto border-b border-hairline-strong bg-well px-1 py-1 sm:px-4 [scrollbar-width:none]">
        <div
          role="tablist"
          aria-label="About Bastien"
          class="grid min-w-[296px] grid-cols-4 gap-1 sm:gap-4"
          @keydown="onTabKeydown"
        >
          <button
            v-for="tab in tabs"
            :id="`about-tab-${tab.id}`"
            :key="tab.id"
            ref="tabButtons"
            type="button"
            role="tab"
            :aria-selected="activeTab === tab.id"
            :aria-controls="`about-panel-${tab.id}`"
            :tabindex="activeTab === tab.id ? 0 : -1"
            class="min-h-11 rounded-full px-2 font-sans text-[13px] font-medium leading-none tracking-[-0.01em] transition-[background-color,color,box-shadow] duration-300 sm:px-4 sm:text-[14px]"
            :class="activeTab === tab.id
              ? 'bg-paper text-ink/85 shadow-[0_0_0_1px_var(--color-hairline-strong)]'
              : 'text-ink/50 hover:bg-paper/60 hover:text-ink/85'"
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <!-- Panels -->
      <Transition name="about-panel" mode="out-in">
        <div
          :id="`about-panel-${activeTab}`"
          :key="activeTab"
          role="tabpanel"
          :aria-labelledby="`about-tab-${activeTab}`"
          tabindex="0"
          class="m-3 rounded-[16px] focus-visible:outline-offset-2 sm:m-4"
        >
          <!-- About -->
          <div v-if="activeTab === 'about'" class="grid gap-3 sm:gap-4 lg:grid-cols-12">
            <div class="flex flex-col justify-between gap-8 rounded-[16px] p-5 sm:p-8 lg:col-span-5">
              <p class="eyebrow">In short</p>
              <p class="display-md text-ink/85 text-pretty">
                I’m a design engineer with a background in <em>art direction and entrepreneurship</em>. I design digital products by combining <em>strategy, UX and visual design</em> to turn complex ideas into clear, meaningful experiences.
              </p>
            </div>
            <div class="grid gap-3 sm:gap-4 lg:col-span-7">
              <div
                v-for="block in aboutBlocks"
                :key="block.label"
                class="flex flex-col gap-2 rounded-[16px] border border-hairline-strong bg-paper p-5 sm:p-6"
              >
                <h3 class="eyebrow">{{ block.label }}</h3>
                <p class="text-body">
                  {{ block.lead }}<strong class="font-medium text-ink">{{ block.strong }}</strong>{{ block.rest }}
                </p>
              </div>
            </div>
          </div>

          <!-- Resume -->
          <div v-else-if="activeTab === 'resume'" class="grid gap-3 sm:gap-4 lg:grid-cols-12">
            <div class="flex flex-col gap-4 rounded-[16px] border border-hairline-strong bg-paper p-5 sm:p-6 lg:col-span-7">
              <h3 class="eyebrow">Experience</h3>
              <ul class="flex flex-col">
                <li
                  v-for="item in experience"
                  :key="item.title + item.detail"
                  class="flex items-center gap-4 border-t border-hairline py-4 first:border-t-0 first:pt-1 last:pb-1"
                >
                  <img :src="item.image" alt="" width="40" height="40" loading="lazy" class="size-10 shrink-0 rounded-full object-cover card-hairline" />
                  <div class="flex min-w-0 flex-col gap-0.5">
                    <p class="font-serif text-[21px] leading-tight tracking-[-0.01em] text-ink">{{ item.title }}</p>
                    <p class="text-meta">{{ item.detail }}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div class="flex flex-col gap-3 sm:gap-4 lg:col-span-5">
              <div class="flex flex-col gap-4 rounded-[16px] border border-hairline-strong bg-paper p-5 sm:p-6">
                <h3 class="eyebrow">Education</h3>
                <ul class="flex flex-col">
                  <li
                    v-for="item in education"
                    :key="item.title"
                    class="flex items-center gap-4 border-t border-hairline py-4 first:border-t-0 first:pt-1 last:pb-1"
                  >
                    <img :src="item.image" alt="" width="40" height="40" loading="lazy" class="size-10 shrink-0 rounded-full object-cover card-hairline" />
                    <div class="flex min-w-0 flex-col gap-0.5">
                      <p class="font-serif text-[21px] leading-tight tracking-[-0.01em] text-ink">{{ item.title }}</p>
                      <p class="text-meta">{{ item.detail }}</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div class="flex flex-1 flex-col gap-4 rounded-[16px] border border-hairline-strong bg-paper p-5 sm:p-6">
                <h3 class="eyebrow">Selected Skills</h3>
                <ul class="flex flex-wrap gap-1.5">
                  <li v-for="skill in skills" :key="skill" class="chip">{{ skill }}</li>
                </ul>
                <a
                  href="/cv-en.pdf"
                  download="2026_04_cv_bartys_bastien_en.pdf"
                  class="btn btn-primary mt-auto self-start"
                >
                  download .pdf <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>

          <!-- Principles -->
          <ol v-else-if="activeTab === 'principles'" class="grid gap-3 sm:gap-4 lg:grid-cols-2">
            <li
              v-for="principle in principles"
              :key="principle.numeral"
              class="flex overflow-hidden rounded-[16px] border border-hairline-strong bg-paper"
            >
              <span
                class="flex w-14 shrink-0 items-center justify-center border-r border-hairline-strong bg-well font-serif text-[26px] leading-none tracking-[0.1em] text-accent sm:w-20 sm:text-[32px]"
                aria-hidden="true"
              >{{ principle.numeral }}</span>
              <div class="flex min-w-0 flex-col justify-center gap-1 p-5 sm:p-8">
                <h3 class="text-pretty font-serif text-[26px] font-normal italic leading-[1.25] text-ink sm:text-[32px]">{{ principle.title }}</h3>
                <p class="text-pretty font-sans text-[15px] leading-[1.5] tracking-[-0.01em] text-ink/72 sm:text-[16px]">{{ principle.line }}</p>
              </div>
            </li>
          </ol>

          <!-- Reading -->
          <ul v-else class="grid gap-3 sm:grid-cols-2 sm:gap-4">
            <li
              v-for="book in readings"
              :key="book.title"
              class="flex gap-5 rounded-[16px] border border-hairline-strong bg-paper p-5 sm:p-6"
            >
              <ItemBook :book-image="book.image" class="aspect-[0.65] w-[72px] shrink-0 sm:w-[88px]" />
              <div class="flex min-w-0 flex-col gap-2">
                <h3 class="display-sm">{{ book.title }}</h3>
                <p class="text-body">{{ book.summary }}</p>
                <p class="text-meta italic">{{ book.note }}</p>
                <p class="mt-auto flex items-center gap-2 pt-2">
                  <span class="flex gap-1" aria-hidden="true">
                    <span
                      v-for="dot in 5"
                      :key="dot"
                      class="size-1.5 rounded-full"
                      :class="dot <= ratingValue(book.rating) ? 'bg-accent' : 'bg-hairline-strong'"
                    />
                  </span>
                  <span class="text-meta"><span class="sr-only">Rating: </span>{{ book.rating }}</span>
                </p>
              </div>
            </li>
          </ul>
        </div>
      </Transition>
    </div>
  </section>
</template>

<style scoped>
.about-panel-enter-active,
.about-panel-leave-active {
  transition: opacity 0.25s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}

.about-panel-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.about-panel-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .about-panel-enter-active,
  .about-panel-leave-active {
    transition: none;
  }

  .about-panel-enter-from {
    transform: none;
  }
}
</style>
