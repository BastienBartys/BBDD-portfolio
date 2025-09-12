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
  <div class="flex flex-col flex-1 overflow-hidden">
    <!-- Messages -->

    <div class="flex flex-col h-full overflow-scroll overlay-scroll -mb-2">
    <!-- Scrollable section -->      
      <div class="relative flex flex-col h-fit p-8 gap-8">
      <!-- Initial message from Bastien -->
        <div class="flex flex-col gap-2 font-sans">
          <p class="font-bold">Bastien <span class="text-green-500">*</span></p>
          <div class="flex flex-col gap-2 leading-5">
            <p class="">Hi, I'm Bastien, a freelance 360° designer.</p>
            <p>I have a master in product design management (whatever that means) and certificates from one of the best
              business schools in the world.</p>
            <p>I love learning new things, testing new tools, and lately, I've been getting into code.</p>
            <p>When I'm not designing, you'll find me playing violin, sketching architecture concepts, or overthinking my
              next chess move.</p>
            <p>I'm currently open to new opportunities in anything design related.</p>
            <p>Nullam luctus velit ex, a tincidunt lorem volutpat vehicula. Praesent id sem ante. Sed ultricies blandit enim, in aliquet nibh condimentum et. Donec sollicitudin tellus vitae fermentum consectetur. Cras eget lorem iaculis, feugiat nisi eget, accumsan lacus. Interdum et malesuada fames ac ante ipsum primis in faucibus. Maecenas sit amet justo convallis, luctus est vel, semper felis. Aliquam tristique sem a elit luctus, sit amet suscipit sem hendrerit. Pellentesque nec nibh dolor. Vestibulum a odio arcu. Suspendisse felis diam, tempor id dignissim id, convallis quis turpis. Etiam dapibus consequat venenatis. Vestibulum sagittis tortor risus, quis tincidunt erat faucibus pharetra. Mauris et enim vitae diam dictum vehicula. Aenean at suscipit augue. Proin accumsan euismod ullamcorper. Maecenas sed aliquet sem, eget vulputate odio. Donec placerat orci in urna iaculis posuere. Cras ullamcorper risus vel augue sollicitudin tempus. Sed sed turpis leo. Aliquam non nulla consequat, egestas quam in, mattis sem. Fusce mi est, varius ut condimentum et, pretium id tellus. Maecenas dui risus, viverra eu nibh sit amet, malesuada laoreet odio. Nunc iaculis pellentesque justo, sed congue justo mattis quis. Praesent odio magna, elementum ut magna sed, vehicula tincidunt justo. Proin eu dui vel augue suscipit facilisis. Maecenas feugiat finibus urna, sed fringilla leo fermentum nec. Quisque a augue vitae sapien sodales pharetra et eu ipsum. Nullam dignissim ipsum a est feugiat, et volutpat erat lacinia. Duis viverra metus egestas, hendrerit nunc non, luctus odio. Praesent eget nulla a mi pulvinar dictum in id neque. Nulla at massa tortor. Morbi nec eros ut purus posuere dignissim. Ut blandit eu mi vel varius. Nam tristique neque tellus, nec tincidunt tortor molestie nec. Phasellus cursus massa augue, a viverra lacus consequat vel. Vestibulum id ante ac sapien hendrerit euismod sit amet ac elit. Sed vehicula sed metus pellentesque luctus. Pellentesque congue urna sit amet nisl maximus ultricies. Maecenas gravida est id magna scelerisque commodo. Integer ultricies neque et lobortis lobortis. Pellentesque vitae ipsum vehicula arcu lacinia volutpat vel ut enim.</p>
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
    </div>

    <!-- Input Box -->
    <div class="flex flex-col items-center w-full p-4 bg-white">
      <div
        class="flex flex-col bg-white p-4 pb-2 rounded-2xl w-full border-[2px] border-neutral-300 shadow-input"
      >
        <div ref="target">
          <textarea
            ref="messageTextarea"
            v-model="messageInput"
            type="text"
            placeholder="Ask about projects, hobbies..."
            class="w-full resize-none text-gray-900 placeholder-gray-400 dark:placeholder-gray-500  focus:outline-none min-h-10 placeholder:font-medium max-h-[150px]"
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
