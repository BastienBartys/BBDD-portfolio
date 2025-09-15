<script lang="ts" setup>
import { computed } from "vue";
import { Chat } from "@ai-sdk/vue";
import { DefaultChatTransport } from "ai";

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
  <!-- Messages -->
  <div class="flex flex-col flex-1 overflow-hidden font-sans leading-5">
    <!-- Scrollable section -->
    <div class="relative overflow-auto flex flex-col h-full overlay-scroll gap-4 pb-8 -mb-4">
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
          <!--<p>Nullam luctus velit ex, a tincidunt lorem volutpat vehicula. Praesent id sem ante. Sed ultricies blandit enim, in aliquet nibh condimentum et. Donec sollicitudin tellus vitae fermentum consectetur. Cras eget lorem iaculis, feugiat nisi eget, accumsan lacus. Interdum et malesuada fames ac ante ipsum primis in faucibus. Maecenas sit amet justo convallis, luctus est vel, semper felis. Aliquam tristique sem a elit luctus, sit amet suscipit sem hendrerit. Pellentesque nec nibh dolor. Vestibulum a odio arcu. Suspendisse felis diam, tempor id dignissim id, convallis quis turpis. Etiam dapibus consequat venenatis. Vestibulum sagittis tortor risus, quis tincidunt erat faucibus pharetra. Mauris et enim vitae diam dictum vehicula. Aenean at suscipit augue. Proin accumsan euismod ullamcorper. Maecenas sed aliquet sem, eget vulputate odio. Donec placerat orci in urna iaculis posuere. Cras ullamcorper risus vel augue sollicitudin tempus. Sed sed turpis leo. Aliquam non nulla consequat, egestas quam in, mattis sem. Fusce mi est, varius ut condimentum et, pretium id tellus. Maecenas dui risus, viverra eu nibh sit amet, malesuada laoreet odio. Nunc iaculis pellentesque justo, sed congue justo mattis quis. Praesent odio magna, elementum ut magna sed, vehicula tincidunt justo. Proin eu dui vel augue suscipit facilisis. Maecenas feugiat finibus urna, sed fringilla leo fermentum nec. Quisque a augue vitae sapien sodales pharetra et eu ipsum. Nullam dignissim ipsum a est feugiat, et volutpat erat lacinia. Duis viverra metus egestas, hendrerit nunc non, luctus odio. Praesent eget nulla a mi pulvinar dictum in id neque. Nulla at massa tortor. Morbi nec eros ut purus posuere dignissim. Ut blandit eu mi vel varius. Nam tristique neque tellus, nec tincidunt tortor molestie nec. Phasellus cursus massa augue, a viverra lacus consequat vel. Vestibulum id ante ac sapien hendrerit euismod sit amet ac elit. Sed vehicula sed metus pellentesque luctus. Pellentesque congue urna sit amet nisl maximus ultricies. Maecenas gravida est id magna scelerisque commodo. Integer ultricies neque et lobortis lobortis. Pellentesque vitae ipsum vehicula arcu lacinia volutpat vel ut enim.</p> -->
        </div>
      </div>

      <!-- AI SDK Vue Messages -->
      <div v-for="group in groupedMessages" :key="group.user.id" class="relative flex flex-col gap-2">
        <!-- User -->
        <div class="sticky top-0 flex p-4">
          <div class="overflow-hidden flex w-full p-2 bg-[#33312E] leading-5 text-neutral-200 rounded-lg">
            <div v-for="(part, partIndex) in group.user.parts" :key="`user-${group.user.id}-${partIndex}`">
              <div v-if="part.type === 'text'">{{ part.text }}</div>
            </div>
          </div>
        </div>

        <!-- Assistant -->
        <div class="flex flex-col px-8 gap-2">
          <!-- <p>Nullam luctus velit ex, a tincidunt lorem volutpat vehicula. Praesent id sem ante. Sed ultricies blandit enim, in aliquet nibh condimentum et. Donec sollicitudin tellus vitae fermentum consectetur. Cras eget lorem iaculis, feugiat nisi eget, accumsan lacus. Interdum et malesuada fames ac ante ipsum primis in faucibus. Maecenas sit amet justo convallis, luctus est vel, semper felis. Aliquam tristique sem a elit luctus, sit amet suscipit sem hendrerit. Pellentesque nec nibh dolor. Vestibulum a odio arcu. Suspendisse felis diam, tempor id dignissim id, convallis quis turpis. Etiam dapibus consequat venenatis. Vestibulum sagittis tortor risus, quis tincidunt erat faucibus pharetra. Mauris et enim vitae diam dictum vehicula. Aenean at suscipit augue. Proin accumsan euismod ullamcorper. Maecenas sed aliquet sem, eget vulputate odio. Donec placerat orci in urna iaculis posuere. Cras ullamcorper risus vel augue sollicitudin tempus. Sed sed turpis leo. Aliquam non nulla consequat, egestas quam in, mattis sem. Fusce mi est, varius ut condimentum et, pretium id tellus. Maecenas dui risus, viverra eu nibh sit amet, malesuada laoreet odio. Nunc iaculis pellentesque justo, sed congue justo mattis quis. Praesent odio magna, elementum ut magna sed, vehicula tincidunt justo. Proin eu dui vel augue suscipit facilisis. Maecenas feugiat finibus urna, sed fringilla leo fermentum nec. Quisque a augue vitae sapien sodales pharetra et eu ipsum. Nullam dignissim ipsum a est feugiat, et volutpat erat lacinia. Duis viverra metus egestas, hendrerit nunc non, luctus odio. Praesent eget nulla a mi pulvinar dictum in id neque. Nulla at massa tortor. Morbi nec eros ut purus posuere dignissim. Ut blandit eu mi vel varius. Nam tristique neque tellus, nec tincidunt tortor molestie nec. Phasellus cursus massa augue, a viverra lacus consequat vel. Vestibulum id ante ac sapien hendrerit euismod sit amet ac elit. Sed vehicula sed metus pellentesque luctus. Pellentesque congue urna sit amet nisl maximus ultricies. Maecenas gravida est id magna scelerisque commodo. Integer ultricies neque et lobortis lobortis. Pellentesque vitae ipsum vehicula arcu lacinia volutpat vel ut enim.</p> -->
          <div v-for="assistant in group.assistants" :key="assistant.id" class="flex">
            <div v-for="(part, partIndex) in assistant.parts" :key="`assistant-${assistant.id}-${partIndex}`">
              <div v-if="part.type === 'text'">{{ part.text }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Input Box Wrapper -->
    <div class="z-10 items-center flex flex-col w-full p-4 pt-0">
      <!-- Input Box -->
      <div class="flex flex-col items-end w-full bg-white rounded-2xl shadow-input">
        <div ref="target" class="w-full p-4">
          <textarea
            ref="messageTextarea"
            v-model="messageInput"
            type="text"
            placeholder="Ask about projects, hobbies..."
            class="w-full resize-none text-gray-900 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none"
            @keypress="handleTextareaKeyPress"
          ></textarea>
        </div>

        <!-- Button -->
        <div class="flex h-8 w-8 mb-4 mr-4">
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

      <!-- Thank You Matéo Box -->
      <div class="flex w-fit rounded-b-lg p-2 text-[10px] leading-[12px] text-white/50 bg-black/80 mateo-shadow">
        Thanks to my friend <a href="https://www.linkedin.com/in/matéo-siam" class="text-white/75 hover:text-white underline">&nbsp;@Matéo&nbsp;</a>who helped me build this.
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
