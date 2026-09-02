<script setup lang="ts">

import { onMounted, onUnmounted, ref } from 'vue'
import SectionSeparator from './Section-Separator.vue'
import ItemGrid from './Item-Grid.vue'
import ItemBook from './Item-Book.vue'

type AboutTab = 'about' | 'resume' | 'principles' | 'reading'

const tabs: { id: AboutTab; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'resume', label: 'Resume' },
  { id: 'principles', label: 'Principles' },
  { id: 'reading', label: 'Reading' },
]

const activeTab = ref<AboutTab>('about')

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
  'True Beauty Comes From Intention.',
  'Absorb Complexity. Don’t Expose It.',
  'Strategy Before Interface.',
  'Clarity Is A Form Of Care.',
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

const isTypingInField = (target: EventTarget | null) => {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

const handleKeydown = (e: KeyboardEvent) => {
  if (isTypingInField(e.target)) return

  const btn = document.getElementById('contact-me-about')
  if (e.key === 'Enter' && btn) {
    const rect = btn.getBoundingClientRect()
    const isVisible = rect.top >= 0 && rect.bottom <= window.innerHeight
    if (isVisible) {
      e.preventDefault()
      ;(btn as HTMLAnchorElement).click()
    }
  }
}

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))

</script>

<template>
    <div class="flex flex-col w-full">
        <!-- Head -->
        <div class="flex flex-col gap-2 px-8 py-4 md:items-center">
            <p class="text-[25px] leading-[32px] italic text-black">“Life is such as our thoughts make it.”</p>
            <p class="body-sm text-black/25">— Marcus Aurelius</p>
        </div>
        <!-- Nav -->
        <div class="box-parent grid grid-cols-[32px_repeat(4,1fr)_32px] sticky bottom-0">
            <item-grid />
            <button
                v-for="tab in tabs"
                :key="tab.id"
                type="button"
                class="relative flex-1 py-4 text-center shadow-child md:flex-none link-sm"
                :class="activeTab === tab.id
                    ? '!text-black/75 bg-[#EBEBEB] hover:!text-black !no-underline'
                    : ''"
                :aria-pressed="activeTab === tab.id"
                @click="activeTab = tab.id"
            >
                <span
                    v-if="activeTab === tab.id"
                    class="absolute bottom-0 inset-x-0 h-[4px] bg-active-nav"
                    aria-hidden="true"
                />
                {{ tab.label }}
            </button>
            <item-grid />
        </div>
        <!-- Content -->
        <div class="box-parent flex-col">
            <!-- About -->
            <template v-if="activeTab === 'about'">
                <div class="flex py-4 px-8 shadow-child">
                    <p class="body-sm text-black/75">
                        I’m a design engineer with a background in <span class="font-semibold">art direction and entrepreneurship</span>. I design digital products by combining <span class="font-semibold">strategy, UX and visual design</span> to turn complex ideas into clear, meaningful experiences.
                    </p>
                </div>
                <div class="grid grid-cols-[32px_1fr_32px] shadow-child">
                    <item-grid />
                    <div class="flex flex-col py-4 px-8 gap-2 shadow-child">
                        <p class="body-sm text-black/25">Complex Systems</p>
                        <p class="body-sm text-black/75">
                            I’m drawn to complex systems — <span class="font-semibold">products where understanding the problem is as important as designing the solution</span>. From fashion logistics to remote collaboration and emergency healthcare, my work focuses on making difficult workflows easier to understand and use.
                        </p>
                    </div>
                    <item-grid />
                </div>
                <div class="grid grid-cols-[32px_1fr_32px] shadow-child">
                    <item-grid />
                    <div class="flex flex-col py-4 px-8 gap-2 shadow-child">
                        <p class="body-sm text-black/25">Design Principles</p>
                        <p class="body-sm text-black/75">
                            I believe good design starts with intention. Before creating interfaces, I like to question assumptions, understand the people involved, and define the right problems to solve. The goal is not to simplify everything, but to create products that <span class="font-semibold">absorb complexity instead of exposing it</span>.
                        </p>
                    </div>
                    <item-grid />
                </div>
                <div class="grid grid-cols-[32px_1fr_32px] shadow-child">
                    <item-grid />
                    <div class="flex flex-col py-4 px-8 gap-2 shadow-child">
                        <p class="body-sm text-black/25">Looking For</p>
                        <p class="body-sm text-black/75">
                            I’m currently looking to work with teams building ambitious <span class="font-semibold">products where design has a real influence</span> on strategy, user experience and the direction of the product.
                        </p>
                    </div>
                    <item-grid />
                </div>
            </template>

            <!-- Resume -->
            <template v-else-if="activeTab === 'resume'">
                <div class="flex flex-col py-4 px-8 gap-3 shadow-child">
                    <p class="body-sm text-black/25">Experience</p>
                    <div
                        v-for="item in experience"
                        :key="item.title + item.detail"
                        class="flex items-center gap-3"
                    >
                        <img :src="item.image" alt="" class="size-8 object-cover shrink-0" />
                        <div class="flex flex-col gap-0.5 min-w-0">
                            <p class="body-sm font-semibold text-black/75">{{ item.title }}</p>
                            <p class="body-sm text-black/25">{{ item.detail }}</p>
                        </div>
                    </div>
                </div>
                <div class="flex flex-col py-4 px-8 gap-3 shadow-child">
                    <p class="body-sm text-black/25">Education</p>
                    <div
                        v-for="item in education"
                        :key="item.title"
                        class="flex items-center gap-3"
                    >
                        <img :src="item.image" alt="" class="size-8 object-cover shrink-0" />
                        <div class="flex flex-col gap-0.5 min-w-0">
                            <p class="body-sm font-semibold text-black/75">{{ item.title }}</p>
                            <p class="body-sm text-black/25">{{ item.detail }}</p>
                        </div>
                    </div>
                </div>
                <div class="flex flex-col py-4 px-8 gap-2 shadow-child">
                    <p class="body-sm text-black/25">Selected Skills</p>
                    <p class="body-sm text-black/75">{{ skills.join('  ') }}</p>
                </div>
                <div class="flex justify-center py-4 px-8 shadow-child">
                    <a
                        href="/cv-en.pdf"
                        download="2026_04_cv_bartys_bastien_en.pdf"
                        class="flex w-fit rounded-sm gap-1 p-2 bg-button shadow-button"
                    >
                        <p class="label-sm text-black/75">download .pdf</p>
                    </a>
                </div>
            </template>

            <!-- Principles -->
            <template v-else-if="activeTab === 'principles'">
                <div
                    v-for="principle in principles"
                    :key="principle"
                    class="flex justify-center py-6 px-8 shadow-child"
                >
                    <p class="title-md text-black/75 text-center">{{ principle }}</p>
                </div>
            </template>

            <!-- Reading -->
            <template v-else>
                <div
                    v-for="book in readings"
                    :key="book.title"
                    class="grid grid-cols-[auto_1fr_auto] items-start gap-4 py-4 px-8 shadow-child"
                >
                    <ItemBook
                        :book-image="book.image"
                        class="w-[48px] aspect-[0.65] shrink-0"
                    />
                    <div class="flex flex-col gap-1 min-w-0">
                        <p class="title-md text-black/75">{{ book.title }}</p>
                        <p class="body-sm text-black/75">{{ book.summary }}</p>
                        <p class="body-sm text-black/25">{{ book.note }}</p>
                    </div>
                    <p class="body-sm text-black/25 shrink-0">{{ book.rating }}</p>
                </div>
            </template>
        </div>

        <section-separator />
    </div>
</template>
