<script setup lang="ts">
    import ItemBook from './Item-Book.vue' 
</script>

<template>
    <div class="box-parent grid grid-cols-8 grid-rows-[auto_1fr]">
        <div class="col-span-8 flex flex-col p-4 items-center justify-center">
            <h3 class="">Because you scrolled all the way</h3>
        </div>
        <div class="col-span-4 box-child-md flex-col shadow-child">
            <div class="flex flex-col gap-1">
                <p class="title-lg text-black/75">My favorite reads</p>
                <p class="body-sm text-black/75">As of Q2 2026.</p>
            </div>
            <div class="flex flex-wrap box-child-md items-center">
                <ItemBook class="aspect-[0.65] w-[75px]" book-image="images/books/TheDesignOfEverydayThings.jpg"></ItemBook>
                <ItemBook class="aspect-[0.65] w-[105px]" book-image="images/books/TheVisionOfTheAnointed.jpg"></ItemBook>
                <ItemBook class="aspect-[0.65] w-[85px]" book-image="images/books/ZeroToOne.jpg"></ItemBook>
                <ItemBook class="aspect-[0.70] w-[70px]" book-image="images/books/FengShuiModern.jpg"></ItemBook>
                <ItemBook class="aspect-[0.70] w-[70px]" book-image="images/books/TheDictionnaryOfObscureSorrows.jpg"></ItemBook>
                <ItemBook class="aspect-[0.65] w-[90px]" book-image="images/books/HowToThinkLikeARomanEmperor.jpg"></ItemBook>
                <ItemBook class="aspect-[0.65] w-[100px]" book-image="images/books/BasicEconomics.jpg"></ItemBook>
                <ItemBook class="aspect-[0.85] w-[150px]" book-image="images/books/NeverTooSmall.jpg"></ItemBook>
                <ItemBook class="aspect-[0.65] w-[80px]" book-image="images/books/TalkingToStrangers.jpg"></ItemBook>
                <ItemBook class="aspect-[0.65] w-[75px]" book-image="images/books/TheNaturalOrderOfMoney.jpg"></ItemBook>
                <ItemBook class="aspect-[1.40] w-[125px]" book-image="images/books/101ThingsILearnedInArchitectureSchool.jpg"></ItemBook>
                <ItemBook class="aspect-[0.65] w-[60px]" book-image="images/books/LeCorbusier.jpg"></ItemBook>
                <ItemBook class="aspect-[0.65] w-[80px]" book-image="images/books/AtomicHabits.jpg"></ItemBook>
            </div>
        </div> 
        <div class="col-span-4 box-child-md flex-col shadow-child">
            <div class="flex flex-col gap-1">
                <p class="title-lg text-black/75">A game you never heard of</p>
                <p class="body-sm text-black/75">Make your move.</p>
            </div>
        </div> 
    </div>
</template>