<script setup lang="ts"></script>

<template>
  <!-- Master -->
  <div class="overflow-hidden relative flex flex-col md:flex-row w-full h-full rounded-2xl md:rounded-lg md:rounded-tr-xl shadow-project-grid">
    <!-- Numbers -->
    <!-- <div
      class="hidden md:grid grid-cols-1 grid-rows-6 text-center items-center px-3 text-black/60 md:border-r border-neutral-500/20"
    >
      <span>1</span>
      <span>2</span>
      <span>3</span>
      <span>4</span>
      <span>5</span>
      <span>6</span>
    </div> -->
    <!-- Grid Flex -->
    <div class="flex flex-col w-full h-full overflow-auto">
      <!-- Grid -->
      <div class="h-fit md:h-full grid md:grid-cols-4 row-auto gap-2 p-8 md:p-2 md:border-b border-neutral-500/20">
        <!-- Grid Content -->
    <HeaderMobile class="md:hidden"></HeaderMobile>

        <div class="aspect-square md:aspect-auto relative overflow-hidden flex bg-card p-4 rounded-lg shadow-card">
          <p class="text-sm text-neutral-500 font-sans">{{ $t("projects.luteria") }}</p>
          <div
            class="absolute overflow-hidden aspect-video flex h-full left-[48px] top-[68px] rounded-tl-xl bg-gray-300 shadow-screen bg-[url('/images/projects/luteria/luteria-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:left-[38px]"
          ></div>
        </div>
        <div class="aspect-square md:aspect-auto relative overflow-hidden flex bg-card p-4 shadow-card rounded-lg">
          <p class="text-sm text-neutral-500 font-sans">{{ $t("projects.design_everyday") }}</p>
          <Book image-url="/images/books/designeveryday.jpg"></Book>
        </div>
        <div
          class="aspect-video md:aspect-auto relative overflow-hidden flex bg-card rounded-lg p-4 col-span-1 md:col-span-2 shadow-card"
        >
          <p class="text-sm text-neutral-500 font-sans">{{ $t("projects.seve") }}</p>
          <div
            class="absolute overflow-hidden aspect-video flex inset-x-[48px] top-[68px] rounded-t-xl bg-gray-300 shadow-screen bg-[url('/images/projects/sève/sève-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:inset-x-[38px]"
          ></div>
        </div>
        <div
          class="aspect-video md:aspect-auto relative overflow-hidden flex bg-card rounded-lg p-4 col-span-1 md:col-span-2 shadow-card"
        >
          <p class="text-sm text-neutral-500 font-sans">{{ $t("projects.holooffice") }}</p>
          <div
            class="absolute overflow-hidden aspect-video flex inset-x-[48px] top-[68px] rounded-t-xl bg-gray-300 shadow-screen bg-[url('/images/projects/holoffice/holoffice-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:inset-x-[38px]"
          ></div>
        </div>
        <div
          class="aspect-video md:aspect-auto flex rounded-lg bg-[url('/images/3dshader1.png')] bg-cover bg-center shadow-card"
        ></div>
        <div
          class="aspect-square md:aspect-auto relative overflow-hidden flex bg-card rounded-lg flex-col p-4 shadow-card"
        >
          <p class="text-sm text-neutral-500 font-sans">{{ $t("projects.debby_drago") }}</p>
          <div
            class="absolute overflow-hidden aspect-video flex h-full left-[48px] top-[68px] rounded-tl-xl bg-gray-300 shadow-screen bg-[url('/images/projects/debby/debby-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:left-[38px]"
          ></div>
        </div>
        <div
          class="aspect-video md:aspect-auto flex rounded-lg bg-[url('/images/3dshader2.png')] bg-cover bg-center shadow-card"
        ></div>
        <div
          class="aspect-square md:aspect-auto relative overflow-hidden flex bg-card rounded-lg flex-col p-4 shadow-card"
        >
          <p class="text-sm text-neutral-500 font-sans">{{ $t("projects.get_star") }}</p>
          <div
            class="absolute overflow-hidden aspect-video flex h-full left-[48px] top-[68px] rounded-tl-xl bg-gray-300 shadow-screen bg-[url('/images/projects/getstar/getstar-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:left-[38px]"
          ></div>
        </div>
        <div
          class="aspect-square md:aspect-auto relative overflow-hidden flex bg-card rounded-lg flex-col p-4 shadow-card"
        >
          <p class="text-sm text-neutral-500 font-sans">{{ $t("projects.armoni") }}</p>
          <div
            class="absolute overflow-hidden aspect-video flex h-full left-[48px] top-[68px] rounded-tl-xl bg-gray-300 shadow-screen bg-[url('/images/projects/armoni/armoni-thumbnail.png')] bg-cover transition-all duration-250 ease-out hover:left-[38px]"
          ></div>
        </div>
        <div
          class="aspect-square md:aspect-auto relative overflow-hidden flex bg-card rounded-lg flex-col shadow-card p-4"
        >
          <p class="text-sm text-neutral-500 font-sans">{{ $t("projects.fengshui") }}</p>
          <Book></Book>
        </div>
      </div>

      <!-- Letters -->
      <!-- <div class="hidden md:grid grid-cols-8 grid-rows-1 text-center items-center px-3 text-black/60">
        <span>A</span>
        <span>B</span>
        <span>C</span>
        <span>D</span>
        <span>E</span>
        <span>F</span>
        <span>G</span>
        <span>H</span>
      </div> -->
    </div>
    <!-- Background Mix - behind everything -->
    <div class="absolute -z-1 inset-0 bg-[#ebebeb] mix-blend-luminosity"></div>
  </div>
</template>
