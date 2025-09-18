<template>
  <div class="absolute bottom-0 w-full flex flex-col shadow-sidebar md:relative md:w-[480px] md:h-screen">
  <!-- Sidebar -->

    <div class="flex flex-col h-full z-10">
    <!-- Wrapper for z-index -->

      <div class="flex flex-col p-8 gap-2">
      <!-- Head -->
        <div class="flex items-center gap-3 opacity-80">
        <!-- Title -->
          <img src="/icons/logo.svg" class="size-[40px]" />
          <h1 class="text-[52px] leading-[56px]">Bastien BARTYS</h1>
        </div>

        <div class="flex gap-2">
        <!-- Links -->
          <Button to="https://drive.google.com/file/d/1xWrxrr6IjyuHDrdQHii3zbb6HwbqAUtV/view?usp=drive_link" text="cv" icon-name="cv" />
          <Button to="mailto:bastien.bartys@protonmail.com" text="email" icon-name="email" />
          <Button to="https://linkedin.com/in/bb-dd/" text="linkedin" icon-name="linkedin" />
          <Button to="https://x.com/bastienbartys" text="twitter" icon-name="twitter" />
        </div>
      </div>

      <!-- ChatBox -->
      <ChatBox />
    </div>

    <!-- Background - behind everything -->
    <div class="absolute -z-1 inset-0 bg-[#f5f5f5] mix-blend-luminosity"></div>
  </div>
</template>
