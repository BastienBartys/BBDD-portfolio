<script lang="ts" setup>
import { computed } from "vue";
import { Chat } from "@ai-sdk/vue";
import { DefaultChatTransport } from "ai";
import { getTextFromMessage } from "@nuxt/ui/utils/ai";

// AI SDK Vue setup
const chat = new Chat({
  transport: new DefaultChatTransport({
    api: "/api/v1/chat",
  }),
});

interface MessageGroup {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  user: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  assistants: any[];
}

const groupedMessages = computed<MessageGroup[]>(() => {
  const groups: MessageGroup[] = [];
  let currentGroup: MessageGroup | null = null;
  for (const message of chat.messages) {
    if (message.role === "user") {
      if (currentGroup) {
        groups.push(currentGroup);
      }
      currentGroup = {
        user: message,
        assistants: [],
      };
    } else if (message.role === "assistant") {
      if (currentGroup) {
        currentGroup.assistants.push(message);
      }
    }
  }
  if (currentGroup) {
    groups.push(currentGroup);
  }
  return groups;
});

// Event Handlers
const submitMessage = (e: Event) => {
  e.preventDefault();
  if (messageInput.value.trim()) {
    chat.sendMessage({ text: messageInput.value.trim() });
    messageInput.value = "";
  }
};

const messageInput = ref("");
</script>

<template>
  <!-- Messages -->
  <div class="flex flex-col flex-1 overflow-hidden font-sans leading-5">
    <!-- Initial message from Bastien -->
    <div class="flex flex-col px-8 gap-2">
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

    <!-- Messages -->
    <UChatMessages :status="chat.status" :should-auto-scroll="true">
      <!-- AI SDK Vue Messages with custom user/assistant handling -->
      <div v-for="group in groupedMessages" :key="group.user.id" class="relative flex flex-col gap-2">
        <!-- User Message - Original styling (no Nuxt UI) -->
        <div class="sticky top-0 flex py-8 px-6">
          <div
            class="overflow-hidden flex w-full justify-center p-2 bg-[#33312E] leading-5 text-neutral-200 rounded-lg"
          >
            <div v-for="(part, partIndex) in group.user.parts" :key="`user-${group.user.id}-${partIndex}`">
              <div v-if="part.type === 'text'">{{ part.text }}</div>
            </div>
          </div>
        </div>

        <!-- Assistant Messages - Use Nuxt UI with MDC -->
        <div class="flex flex-col px-8 gap-2">
          <UChatMessage
            v-for="assistant in group.assistants"
            :key="assistant.id"
            :id="assistant.id"
            :role="assistant.role"
            :parts="assistant.parts"
            variant="naked"
            side="left"
          >
            <template #content>
              <MDC :value="getTextFromMessage(assistant)" :cache-key="assistant.id" unwrap="p" />
            </template>
          </UChatMessage>
        </div>
      </div>
    </UChatMessages>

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
