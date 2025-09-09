<script lang="ts" setup>
import { Chat } from "@ai-sdk/vue";
import { DefaultChatTransport } from "ai";

// AI SDK Vue setup
const chat = new Chat({
  transport: new DefaultChatTransport({
    api: "/api/v1/chat",
  }),
});

// Event Handlers
const handleTextareaKeyPress = (event: KeyboardEvent) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    submitMessage();
  }
};

const submitMessage = () => {
  if (messageInput.value.trim()) {
    chat.sendMessage({ text: messageInput.value.trim() });
    messageInput.value = "";
  }
};

const { textarea: messageTextarea, input: messageInput } = useTextareaAutosize();
</script>

<template>
  <div class="relative font-sans h-full flex flex-col overflow-auto overflow-y-auto">
    <!-- Messages -->
    <div class="flex-1 flex flex-col gap-2 p-4">
      <!-- Initial message from Bastien -->
      <div class="font-sans mt-12">
        <p class="font-bold">Bastien <span class="text-green-500">*</span></p>
        <div class="flex flex-col gap-4 leading-5">
          <p class="mt-2">Hi, I'm Bastien, a freelance 360° designer.</p>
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

      <!-- AI SDK Vue Messages -->
      <div v-for="(message, index) in chat.messages" :key="message.id || index" class="font-sans">
        <template v-if="message.role === 'user'">
          <p class="font-bold text-right">Matéo</p>
          <div class="bg-black/80 text-neutral-200 p-2 rounded-lg text-right rounded-tr-none">
            <div v-for="(part, partIndex) in message.parts" :key="`${message.id}-${part.type}-${partIndex}`">
              <div v-if="part.type === 'text'">{{ part.text }}</div>
            </div>
          </div>
        </template>

        <template v-else-if="message.role === 'assistant'">
          <p class="font-bold">Bastien <span class="text-green-500">*</span></p>
          <div class="bg-amber-800/50 text-white p-2 rounded-lg rounded-tl-none">
            <div v-for="(part, partIndex) in message.parts" :key="`${message.id}-${part.type}-${partIndex}`">
              <div v-if="part.type === 'text'">{{ part.text }}</div>
            </div>
          </div>
        </template>
      </div>
    </div>

    <!-- Input Box -->
    <div class="flex flex-col items-center w-full p-4">
      <div
        class="flex flex-col bg-white p-4 pb-2 rounded-2xl w-full border-[2px] border-neutral-300 shadow-xl shadow-black/30"
      >
        <div ref="target">
          <textarea
            ref="messageTextarea"
            v-model="messageInput"
            type="text"
            placeholder="Ask about projects, hobbies..."
            class="w-full resize-none text-gray-900 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none min-h-10 placeholder:font-medium max-h-[150px]"
            @keypress="handleTextareaKeyPress"
          ></textarea>
        </div>

        <div class="flex w-full justify-end">
          <button
            class="hover:bg-gray-200 bg-neutral-300 inset-shadow-xs inset-shadow-white shadow-xs shadow-black hover:text-gray-900 rounded-md p-[9px] transition-all ease-in-out"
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
      </div>

      <div
        class="flex w-fit rounded-b-lg pt-2 px-2 py-[5px] font-sans text-[10px] text-white/50 bg-black/80 mateo-shadow"
      >
        Thanks to my friend <span class="text-white/75">&nbsp;@Matéo&nbsp;</span>who helped me build this.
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
