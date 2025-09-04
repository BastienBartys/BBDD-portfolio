<template>
  <div class="relative flex flex-col w-[480px] overflow-hidden min-h-0 shadow-[8px_0_16px_-8px_rgba(0,0,0,0.10)]">
    <div class="flex flex-col w-full h-screen min-h-0 z-10">
      <div class="p-8 h-full">
        <!-- Head -->
        <div class="flex flex-col">
          <div class="flex items-center gap-3 opacity-80">
            <!-- Title -->
            <img src="/img/logo.svg" class="size-8 text-black" />
            <h1 class="text-[40px] text-black">Bastien BARTYS</h1>
          </div>
          <div class="flex items-center gap-2 font-sans mt-1">
            <NuxtLink
              to="/"
              class="flex items-center gap-1 px-2 py-1 rounded-md bg-white/40 border-gray-300/90 border leading-[20px] text-black/60"
            >
              <Icon name="material-symbols:article-person-rounded" size="16px"></Icon>
              <p class="text-sm font-medium">cv</p>
            </NuxtLink>
            <NuxtLink
              to="mailto:bastien.bartys@example.com"
              class="flex items-center gap-1 px-2 py-1 rounded-md bg-white/40 border-gray-300/90 border leading-[20px] text-black/60"
            >
              <Icon name="material-symbols:mail-rounded" size="16px"></Icon>
              <p class="text-sm font-medium">email</p>
            </NuxtLink>
            <NuxtLink
              to="https://fr.linkedin.com/in/bb-dd/fr"
              class="flex items-center gap-1 px-2 py-1 rounded-md bg-white/40 border-gray-300/90 border leading-[20px] text-black/60"
            >
              <Icon name="simple-icons:linkedin" size="12px"></Icon>
              <p class="text-sm font-medium">linkedin</p>
            </NuxtLink>
            <NuxtLink
              to="https://twitter.com/bastienbartys"
              class="flex items-center gap-1 px-2 py-1 rounded-md bg-white/40 border-gray-300/90 border leading-[20px] text-black/60"
            >
              <Icon name="simple-icons:x" size="12px"></Icon>
              <p class="text-sm font-medium">twitter</p>
            </NuxtLink>
          </div>
        </div>
        <!-- ChatBox -->
        <ChatBox />
      </div>
    </div>

    <!-- Background - behind everything -->
    <div class="absolute z-0 inset-0 bg-[#f5f5f5] mix-blend-luminosity"></div>
  </div>
</template>
