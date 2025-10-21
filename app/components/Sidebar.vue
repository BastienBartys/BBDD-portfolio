<script setup lang="ts"></script>

<template>
  <div class="overflow-hidden flex flex-col shadow-sidebar w-[440px] bg-bg rounded-lg">
    <!-- Sidebar -->

    <div class="flex flex-col h-full z-10">
      <!-- Wrapper for z-index -->

      <div class="flex flex-col p-8 gap-2">
        <!-- Head -->
        <div class="flex justify-start items-center gap-3 opacity-80">
          <!-- Title -->
          <img src="/icons/logo.svg" class="size-[40px]" />
          <h1 class="text-[48px] leading-[62px]">{{ $t("sidebar.name") }}</h1>
        </div>

        <div class="flex justify-start gap-2">
          <!-- Links -->
          <Button
            to="https://drive.google.com/file/d/1xWrxrr6IjyuHDrdQHii3zbb6HwbqAUtV/view?usp=drive_link"
            :text="$t('sidebar.buttons.cv')"
            icon-name="cv"
          />
          <Button to="mailto:bastien.bartys@protonmail.com" :text="$t('sidebar.buttons.email')" icon-name="email" />
          <Button to="https://linkedin.com/in/bb-dd/" :text="$t('sidebar.buttons.linkedin')" icon-name="linkedin" />
          <Button to="https://x.com/bastienbartys" :text="$t('sidebar.buttons.twitter')" icon-name="twitter" />
        </div>
      </div>

      <!-- ChatBox -->
      <ChatBox />
    </div>

    <!-- Background - behind everything -->
    <!-- <div class="absolute -z-1 inset-0 bg-[#f5f5f5] mix-blend-luminosity"></div> -->
  </div>
</template>
