<script lang="ts" setup>
import { nextTick, onMounted } from "vue";
import { Chat } from "@ai-sdk/vue";
import { DefaultChatTransport } from "ai";
import { getTextFromMessage } from "@nuxt/ui/utils/ai";

// AI SDK Vue setup
const chat = new Chat({
  transport: new DefaultChatTransport({
    api: "/api/v1/chat",
  }),
});

// Refs
const messageInput = ref("");
const messageTextarea = ref();

// Event Handlers
const submitMessage = (e: Event) => {
  e.preventDefault();
  if (messageInput.value.trim()) {
    chat.sendMessage({ text: messageInput.value.trim() });
    messageInput.value = "";
  }
};

// Auto-resize textarea
const adjustTextareaHeight = () => {
  nextTick(() => {
    if (messageTextarea.value) {
      messageTextarea.value.style.height = "auto";
      messageTextarea.value.style.height = messageTextarea.value.scrollHeight + "px";
    }
  });
};

onMounted(adjustTextareaHeight);

watch(messageInput, adjustTextareaHeight);
</script>

<template>
  <!-- Messages -->
  <div class="flex flex-col flex-1 min-h-0 font-sans leading-5">
    <!-- Scrollable Messages Area -->
    <div class="flex-1 min-h-0 overflow-y-auto">
      <!-- Initial message from Bastien -->
      <div class="px-8 py-4">
        <div class="flex flex-col gap-2">
          <p class="font-bold">Bastien <span class="text-green-500">*</span></p>
          <div class="flex flex-col gap-5">
            <p class="">Hi, I'm Bastien, a freelance 360° designer.</p>
            <p>
              I have a master in product design management (whatever that means) and certificates from one of the best
              business schools in the world.
            </p>
            <p>I love learning new things, testing new tools, and lately, I've been getting into code.</p>
            <p>
              When I'm not designing, you'll find me playing violin, sketching architecture concepts, or overthinking my
              next chess move.
            </p>
            <p>I'm currently open to new opportunities in anything design related.</p>
          </div>
        </div>
      </div>

      <div class="space-y-6 px-8">
        <div v-for="message in chat.messages" :key="message.id" class="flex justify-center">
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

    <!-- Input Wrapper -->
    <div class="z-10 flex flex-col w-full p-8 pt-0 items-center bg-bg">
      <!-- Input Box -->
      <div class="flex w-full items-center rounded-2xl shadow-input">
        <!-- Input -->
        <div ref="target" class="flex flex-1 p-4">
          <textarea
            ref="messageTextarea"
            v-model="messageInput"
            type="text"
            placeholder="Ask about projects, hobbies..."
            class="w-full text-gray-900 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none resize-none"
            @keydown.enter.exact.prevent="submitMessage"
            @keydown.enter.shift.exact="() => {}"
          ></textarea>
        </div>

        <!-- Button -->
        <button
          class="flex items-center justify-center w-9 h-9 mr-2 bg-neutral-300 hover:bg-gray-200 inset-shadow-xs inset-shadow-white shadow-xs shadow-black hover:text-gray-900 rounded-lg transition-all ease-in-out"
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

      <!-- Thank You Matéo Box -->
      <div class="flex w-fit rounded-b-lg p-2 text-[10px] leading-[12px] text-white/50 bg-black/80 mateo-shadow">
        Thanks to my friend
        <a href="https://www.linkedin.com/in/matéo-siam" class="text-white/75 hover:text-white underline"
          >&nbsp;@Matéo&nbsp;</a
        >who helped me build this.
      </div>
    </div>
  </div>
</template>

<style scoped>
textarea {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

textarea::-webkit-scrollbar {
  display: none;
}
</style>
