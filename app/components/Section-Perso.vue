<script setup lang="ts">
import ItemBook from './Item-Book.vue'

const books = [
  { aspect: 'aspect-[0.65]', width: 'w-[75px]', image: 'images/books/TheDesignOfEverydayThings.jpg' },
  { aspect: 'aspect-[0.65]', width: 'w-[105px]', image: 'images/books/TheVisionOfTheAnointed.jpg' },
  { aspect: 'aspect-[0.65]', width: 'w-[85px]', image: 'images/books/ZeroToOne.jpg' },
  { aspect: 'aspect-[0.70]', width: 'w-[70px]', image: 'images/books/FengShuiModern.jpg' },
  { aspect: 'aspect-[0.70]', width: 'w-[70px]', image: 'images/books/TheDictionnaryOfObscureSorrows.jpg' },
  { aspect: 'aspect-[0.65]', width: 'w-[90px]', image: 'images/books/HowToThinkLikeARomanEmperor.jpg' },
  { aspect: 'aspect-[0.65]', width: 'w-[100px]', image: 'images/books/BasicEconomics.jpg' },
  { aspect: 'aspect-[0.85]', width: 'w-[150px]', image: 'images/books/NeverTooSmall.jpg' },
  { aspect: 'aspect-[0.65]', width: 'w-[80px]', image: 'images/books/TalkingToStrangers.jpg' },
  { aspect: 'aspect-[0.65]', width: 'w-[75px]', image: 'images/books/TheNaturalOrderOfMoney.jpg' },
  { aspect: 'aspect-[1.40]', width: 'w-[125px]', image: 'images/books/101ThingsILearnedInArchitectureSchool.jpg' },
  { aspect: 'aspect-[0.65]', width: 'w-[60px]', image: 'images/books/LeCorbusier.jpg' },
  { aspect: 'aspect-[0.65]', width: 'w-[80px]', image: 'images/books/AtomicHabits.jpg' },
] as const
</script>

<template>
  <div class="box-parent flex flex-col gap-2 p-4 pb-2 shadow-child">
    <div class="flex flex-col gap-1">
      <h2 class="title-lg text-black/75">Readings</h2>
      <p class="body-sm text-black/75">As of Q2 2026.</p>
    </div>
    <div class="books-marquee-viewport -mx-4">
      <div class="books-marquee-track">
        <div
          v-for="group in 2"
          :key="group"
          class="books-marquee-group"
          :aria-hidden="group === 2"
        >
          <ItemBook
            v-for="book in books"
            :key="`${group}-${book.image}`"
            class="shrink-0"
            :class="[book.aspect, book.width]"
            :book-image="book.image"
          />
        </div>
      </div>
    </div>
  </div>
</template>
