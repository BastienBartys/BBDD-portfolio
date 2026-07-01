<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getTextFromMessage } from "@nuxt/ui/utils/ai";
import { useChat } from "~/composables/useChat";

gsap.registerPlugin(ScrollTrigger)

const props = withDefaults(defineProps<{
  project: string;
  projectSlug?: string;
  suggestions: string[];
  entryAnimate?: boolean;
  entryDelay?: number;
  scrollTrigger?: boolean;
}>(), {
  entryAnimate: false,
  entryDelay: 0,
  scrollTrigger: false,
});

const suggestionList = computed(() =>
  Array.isArray(props.suggestions) ? props.suggestions : [],
);

const { chat, messageInput, messageTextarea } = useChat(props.projectSlug);

const isBusy = computed(() => chat.status === "streaming" || chat.status === "submitted");

const root = ref<HTMLElement | null>(null)
let ctx: gsap.Context | null = null

const sendSuggestion = (text: string) => {
  if (isBusy.value) return;
  chat.sendMessage({ text });
};

const sendMessage = (e?: Event) => {
  e?.preventDefault();
  if (!messageInput.value.trim() || isBusy.value) return;
  chat.sendMessage({ text: messageInput.value.trim() });
  messageInput.value = "";
};

onMounted(async () => {
  if (!props.entryAnimate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  await nextTick()

  const items = root.value?.querySelectorAll('.chat-reveal')
  if (!items?.length || !root.value) return

  ctx = gsap.context(() => {
    gsap.to(items, {
      opacity: 1,
      x: 0,
      duration: 0.6,
      delay: props.entryDelay,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: props.scrollTrigger ? {
        trigger: root.value,
        start: 'top 85%',
        once: true,
      } : undefined,
    })
  }, root.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <div ref="root" :data-entry-animate="entryAnimate || undefined" class="flex flex-col h-screen sticky top-0 min-h-0 bg-bg">
    <div class="chat-reveal shrink-0 p-4 py-2 border-b border-[#e0e0e0] text-center">
      <p class="title-md">
        {{ $t("case_study_chat.title") }}
        <span class="text-primary">*</span>
      </p>
    </div>

    <div class="flex-1 min-h-0 overflow-y-auto p-4">
      <div v-if="chat.messages.length === 0" class="h-full" />

      <div v-else class="flex flex-col gap-4">
        <div
          v-for="message in chat.messages"
          :key="message.id"
          class="flex flex-col gap-1"
          :class="message.role === 'user' ? 'items-end' : 'items-start'"
        >
          <p class="label-sm text-black/50">
            {{ message.role === "user" ? $t("case_study_chat.you") : $t("case_study_chat.clone") }}
          </p>
          <div
            class="body-sm text-black/75"
            :class="message.role === 'user' ? 'text-right' : 'text-left'"
          >
            <MDC :value="getTextFromMessage(message)" :cache-key="message.id" unwrap="p" />
          </div>
        </div>

        <div v-if="isBusy" class="flex items-center gap-1 py-2">
          <span class="size-1.5 rounded-full bg-black/30 animate-[bounce_1s_infinite]" />
          <span class="size-1.5 rounded-full bg-black/30 animate-[bounce_1s_0.1s_infinite]" />
          <span class="size-1.5 rounded-full bg-black/30 animate-[bounce_1s_0.2s_infinite]" />
        </div>
      </div>
    </div>

    <div class="sticky bottom-0 shrink-0 flex flex-col border-t border-[#e0e0e0]">
      <div class="chat-reveal flex p-4 py-2 border-b border-[#e0e0e0]">
        <h3>{{ $t("case_study_chat.ask_more", { project: props.project }) }}</h3>
      </div>

      <button
        v-for="(suggestion, index) in suggestionList"
        :key="suggestion"
        type="button"
        class="chat-reveal flex w-full items-start gap-2 p-4 py-2 text-left body-sm text-black/75 hover:text-black transition-colors disabled:opacity-50"
        :class="index < suggestionList.length - 1 ? 'border-b border-[#e0e0e0]' : ''"
        :disabled="isBusy"
        @click="sendSuggestion(suggestion)"
      >
        <span class="text-black/40 shrink-0">↳</span>
        <span>{{ suggestion }}</span>
      </button>

      <form class="chat-reveal flex items-end gap-2 p-4 border-t border-[#e0e0e0] bg-[#F5F5F5]" @submit.prevent="sendMessage">
        <textarea
          ref="messageTextarea"
          v-model="messageInput"
          rows="1"
          :placeholder="$t('chat.placeholder')"
          class="flex-1 min-h-[24px] max-h-32 resize-none bg-transparent body-sm text-black/75 placeholder:text-black/40 focus:outline-none"
          @keydown.enter.exact.prevent="sendMessage"
        />
        <button
          type="submit"
          class="shrink-0 flex items-center justify-center size-8 text-black/50 hover:text-black disabled:opacity-30 transition-colors"
          :disabled="!messageInput.trim() || isBusy"
          :aria-label="$t('case_study_chat.send')"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="size-4" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
[data-entry-animate] .chat-reveal {
  opacity: 0;
  transform: translateX(-20px);
}

@media (prefers-reduced-motion: reduce) {
  [data-entry-animate] .chat-reveal {
    opacity: 1;
    transform: none;
  }
}

textarea {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

textarea::-webkit-scrollbar {
  display: none;
}
</style>
