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
  <div class="relative h-full flex bg-transparent p-4 gap-4">
    <HeaderMobile class="md:hidden"></HeaderMobile>
    <Sidebar class="hidden md:flex"></Sidebar>
    <ProjectGrid class=""></ProjectGrid>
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
