<script setup lang="ts">
import { getTextFromMessage } from "@nuxt/ui/utils/ai";
import { useChat } from "~/composables/useChat";
import { useView } from "~/composables/useView";

const { setLocale } = useI18n();
const { chat, messageInput, messageTextarea, submitMessage } = useChat();
const { currentView, showChat, showProjects } = useView();

const el = useTemplateRef("el");
// Swipe detection using useSwipe
const { direction } = useSwipe(el);

// Handle swipe gestures
watch(direction, (newDirection) => {
  if (newDirection === "right") {
    // Swipe right: show projects if on chat
    if (currentView.value === "chat") {
      showProjects();
    }
  } else if (newDirection === "left") {
    // Swipe left: show chat if on projects
    if (currentView.value === "projects") {
      showChat();
    }
  }
});

// Switch view when user sends a message (only if on projects view)
watch(
  () => chat.messages?.length ?? 0,
  (newLen, oldLen) => {
    if (newLen > oldLen && currentView.value === "projects") {
      showChat();
    }
  }
);
</script>
<template>
  <div ref="el" class="overflow-hidden relative flex flex-col md:flex-row flex-1 h-full bg-transparent p-2 md:p-4 gap-4">
    <Sidebar class="hidden md:flex"></Sidebar>
    <div class="flex h-full w-full">
      <!-- Conditionally show content based on view -->
      <Transition name="slide" mode="out-in">
        <ProjectGrid v-if="currentView === 'projects'" key="projects"></ProjectGrid>
      </Transition>
      <!-- Chat view for mobile -->
      <Transition name="slide" mode="out-in">
        <div v-if="currentView === 'chat'" key="chat" class="overflow-hidden relative flex flex-col h-full w-full bg-transparent rounded-2xl shadow-project-grid md:hidden">
          <!-- Messages -->
          <div class="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
            <HeaderMobile class="m-0"></HeaderMobile>
            <!-- Links -->
            <div class="flex justify-start gap-2 px-8">
              <Button
                to="https://drive.google.com/file/d/1xWrxrr6IjyuHDrdQHii3zbb6HwbqAUtV/view?usp=drive_link"
                :text="$t('sidebar.buttons.cv')"
                icon-name="cv"
              />
              <Button to="mailto:bastien.bartys@protonmail.com" :text="$t('sidebar.buttons.email')" icon-name="email" />
              <Button to="https://linkedin.com/in/bb-dd/" :text="$t('sidebar.buttons.linkedin')" icon-name="linkedin" />
              <Button to="https://x.com/bastienbartys" :text="$t('sidebar.buttons.twitter')" icon-name="twitter" />
            </div>
            <!-- Initial message from Bastien -->
            <div class="py-4 px-8 font-sans leading-5">
              <div class="flex flex-col gap-2">
                <p class="font-bold">{{ $t("chat.bastien_name") }} <span class="text-green-500">*</span></p>
                <div class="flex flex-col gap-5">
                  <p>{{ $t("chat.bastien_intro") }}</p>
                  <p>{{ $t("chat.bastien_master") }}</p>
                  <p>{{ $t("chat.bastien_learning") }}</p>
                  <p>{{ $t("chat.bastien_hobbies") }}</p>
                  <p>{{ $t("chat.bastien_opportunities") }}</p>
                </div>
              </div>
            </div>
            <div class="space-y-6 px-8 pb-20 font-sans leading-5">
              <div v-for="message in chat.messages ?? []" :key="message.id" class="flex justify-center">
                <div
                  v-if="message.role === 'user'"
                  class="w-full text-center bg-[#33312E] leading-5 text-neutral-200 rounded-lg p-2"
                >
                  <MDC :value="getTextFromMessage(message)" :cache-key="message.id" unwrap="p" />
                </div>
                <div v-else class="w-full">
                  <MDC :value="getTextFromMessage(message)" :cache-key="message.id" unwrap="p" />
                </div>
              </div>
              <!-- Loading indicator -->
              <div v-if="chat.status === 'streaming'" class="flex justify-center">
                <div class="flex items-center gap-2 px-3 py-2 text-neutral-500">
                  <div class="flex gap-1">
                    <div class="size-2 bg-current rounded-full animate-[bounce_1s_infinite]"></div>
                    <div class="size-2 bg-current rounded-full animate-[bounce_1s_0.1s_infinite]"></div>
                    <div class="size-2 bg-current rounded-full animate-[bounce_1s_0.2s_infinite]"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
      <!-- Background Mix - behind everything -->
      <div class="absolute -z-1 inset-0 bg-[#ebebeb] mix-blend-luminosity"></div>
          </div>
      </Transition>
    </div>

    <div class="absolute overflow-hidden flex inset-x-2 bottom-2 p-4 rounded-b-2xl z-50 md:hidden">
        <!-- Input Box -->
        <div class="overflow-hidden flex w-full h-fit bg-bg rounded-2xl shadow-input font-sans">
          <!-- Input -->
          <div ref="target" class="flex w-full h-fit">
            <textarea
              ref="messageTextarea"
              v-model="messageInput"
              type="text"
              :placeholder="$t('chat.placeholder')"
              class="flex w-full h-[40px] p-4 align-middle leading-5 text-gray-900 resize-none placeholder-gray-400 focus:outline-none"
              rows="1"
              @keydown.enter.exact.prevent="submitMessage"
              @keydown.enter.shift.exact="() => {}"
            ></textarea>
          </div>
          <!-- Button -->
          <button
            class="flex h-[36px] m-2 items-center justify-center aspect-square bg-[#D3D5D3] shadow-input-button hover:bg-gray-200 hover:text-gray-900 rounded-lg transition-all ease-in-out"
            :disabled="!messageInput.trim() || chat.status === 'streaming'"
            @click="submitMessage"
          > 
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="size-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
              >
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
        <!-- Blur Mask -->
        <div class="absolute -z-20 inset-0 mask-t-from-10 backdrop-blur-md"></div>
        <!-- Gradient Background -->
        <div class="absolute -z-10 inset-0 bg-linear-to-t from-[#f5f5f5] to-transparent"></div>
      </div>
      
      <!-- Local Gradient Background - behind everything -->
      <div class="absolute -z-10 inset-0 bg-local-gradient"></div>
      
      <!-- Language Switcher
      <div class="absolute top-4 right-4 z-20">
        <h1>{{ $t("homepage.title") }}</h1>
      <button @click="setLocale('fr')">FR</button>
      <button @click="setLocale('en')">EN</button>
    </div>-->
  </div>
  </template>

<style scoped>
/* Blur transitions for view switching */
.slide-enter-active,
.slide-leave-active {
  transition: all 0.2s ease-in-out;
}
.slide-enter-from {
  opacity: 0;
  filter: blur(1rem);
}
.slide-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
