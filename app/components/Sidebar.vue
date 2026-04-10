<script setup lang="ts"></script>

<template>
  <!-- Sidebar -->
  <div class="overflow-hidden flex flex-col w-[440px] min-w-[440px] bg-bg rounded-lg shadow-sidebar">

    <!-- Wrapper for z-index -->
    <div class="flex flex-col h-full z-10">

      <!-- Head -->
      <div class="flex flex-col p-8 gap-2">
        <!-- Title -->
        <div class="flex justify-start items-center gap-3 opacity-80">
          <img src="/icons/logo.svg" class="size-[40px]" />
          <h1 class="text-[48px] leading-[62px]">{{ $t("sidebar.name") }}</h1>
        </div>

        <!-- Links -->
        <div class="flex justify-start gap-2">
          <Button target=_blank to="https://drive.google.com/file/d/1xWrxrr6IjyuHDrdQHii3zbb6HwbqAUtV/view?usp=drive_link" :text="$t('sidebar.buttons.cv')" icon-name="cv" />
          <Button target=_blank to="mailto:bastien.bartys@protonmail.com" :text="$t('sidebar.buttons.email')" icon-name="email" />
          <Button target=_blank to="https://linkedin.com/in/bb-dd/" :text="$t('sidebar.buttons.linkedin')" icon-name="linkedin" />
          <Button target=_blank to="https://x.com/BastienBartys" :text="$t('sidebar.buttons.twitter')" icon-name="twitter" />
        </div>
      </div>

      <!-- ChatBox -->
      <ChatBox />

    </div>
  </div>
</template>

<!-- THIS WILL BECOME THE CHAT COMPONENT THAT WILL BE ACCESSIBLE FROM THE HEADER AND WILL SLIDE IN FROM THE RIGHT SIDE OF THE SCREEN -->