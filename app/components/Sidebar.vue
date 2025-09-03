<template>
  <div
    id="sidebar"
    class="relative flex flex-col w-[480px] overflow-hidden min-h-0 shadow-[8px_0_16px_-8px_rgba(0,0,0,0.10)]"
  >
    <!-- Sidebar -->

    <div id="content-wrapper" class="flex flex-col w-full h-screen min-h-0 z-10">
      <!-- Wrapper for z-index -->

      <div id="head" class="flex flex-none flex-col h-fit p-8 gap-2">
        <!-- Head -->
        <div id="title-flex" class="flex items-center gap-3 opacity-80">
          <!-- Title -->
          <Icon name="heroicons-outline:user" class="w-5 h-5 text-black" />
          <h1 class="font-serif text-[40px] leading-[52px] align-middle text-black">Bastien BARTYS</h1>
        </div>
        <div id="links-layout" class="flex gap-2">
          <NuxtLink icon="heroicons-outline:envelope" to="mailto:deborahdordoni@gmail.com"> email </NuxtLink>
          <NuxtLink icon="simple-icons:linkedin" to="https://linkedin.com/in/bb-dd/"> linkedin </NuxtLink>
          <NuxtLink icon="simple-icons:x" to="https://twitter.com/BastienBartys"> twitter </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Background - behind everything -->
    <div id="added-background" class="absolute z-0 inset-0 bg-[#f5f5f5] mix-blend-luminosity"></div>
  </div>
</template>
