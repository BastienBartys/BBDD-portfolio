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
          <p class="font-bold">{{ $t("chat.bastien_name") }} <span class="text-green-500">*</span></p>
          <div class="flex flex-col gap-5">
            <p class="">{{ $t("chat.bastien_intro") }}</p>
            <p>{{ $t("chat.bastien_master") }}</p>
            <p>{{ $t("chat.bastien_learning") }}</p>
            <p>{{ $t("chat.bastien_hobbies") }}</p>
            <p>{{ $t("chat.bastien_opportunities") }}</p>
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

    <!-- Input & Thank U Wrapper -->
    <div class="z-10 flex flex-col items-center w-full p-8 pt-0 bg-bg">

      <!-- Input Box -->
      <div class="overflow-hidden flex w-full h-fit rounded-2xl shadow-input">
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
          >
          </textarea>
        </div>
        <!-- Button -->
        <button
          class="flex h-[36px] m-2 items-center justify-center aspect-square bg-[#D3D5D3] shadow-input-button hover:bg-gray-200 hover:text-gray-900 rounded-lg transition-all ease-in-out"
          :disabled="!messageInput.trim() || chat.status === 'streaming'"
          @click="submitMessage"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            class="size-3"
            stroke="currentColor"
            stroke-width="2"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18"/>
          </svg>
        </button>
      </div>

      <!-- Thank You Matéo Box -->
      <div class="flex w-fit rounded-b-lg p-2 text-[10px] leading-[12px] text-white/50 bg-black/80 mateo-shadow">
        {{ $t("chat.thanks_friend") }}
        <a href="https://mateo-siam.com/" target="_blank" class="text-white/75 hover:text-white underline"
          >&nbsp;@Matéo&nbsp;</a
        >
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
