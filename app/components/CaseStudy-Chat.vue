<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getTextFromMessage } from "@nuxt/ui/utils/ai";
import { useChat } from "~/composables/useChat";
import { CHAT_MESSAGE_MAX_CHARS, chatErrorKind } from "~/utils/chatError";

gsap.registerPlugin(ScrollTrigger)

const props = withDefaults(defineProps<{
  project: string;
  projectSlug?: string;
  suggestionsSlug?: string;
  entryAnimate?: boolean;
  entryDelay?: number;
  scrollTrigger?: boolean;
}>(), {
  projectSlug: undefined,
  suggestionsSlug: undefined,
  entryAnimate: false,
  entryDelay: 0,
  scrollTrigger: false,
});

const { locale, t } = useI18n();
const { chat, messageInput, messageTextarea } = useChat(props.projectSlug);

const { suggestionList, isLoadingSuggestions, isBusy } = useChatSuggestions(chat, {
  suggestionsSlug: () => props.suggestionsSlug ?? props.projectSlug,
  locale: () => locale.value,
});

const root = ref<HTMLElement | null>(null)
const messagesScroll = ref<HTMLElement | null>(null)
const typewriterComplete = ref(true)
let ctx: gsap.Context | null = null

const lastMessage = computed(() => chat.messages.at(-1))
const showLoadingBubble = computed(() => {
  if (!isBusy.value) return false
  return !lastMessage.value || lastMessage.value.role === "user"
})

const isStreamingAssistant = computed(() => {
  return isBusy.value && lastMessage.value?.role === "assistant"
})

const showInlineSuggestions = computed(() => {
  return chat.messages.length > 0 && typewriterComplete.value && !isBusy.value
})

const inlineSuggestions = computed(() => suggestionList.value)

const hasSuggestionsBlock = computed(() => {
  return showInlineSuggestions.value && (isLoadingSuggestions.value || inlineSuggestions.value.length > 0)
})

// Mobile "focused" mode: while the textfield is active, the sidebar becomes a fixed layer over
// the page and the message list becomes the only scrollable area.
const MOBILE_QUERY = "(width < 48rem)" // below Tailwind `md`
const layout = useCaseStudyChatLayout()
const isInputFocused = ref(false)
const isExpanded = computed(() => isInputFocused.value)

function onInputFocus() {
  isInputFocused.value = window.matchMedia(MOBILE_QUERY).matches
}

function onInputBlur() {
  isInputFocused.value = false
}

// The suggestions remount when they move between the scroll area and the footer.
// Skip their own entrance while the shared move is playing.
const isSwitchingLayout = ref(false)
const entered = ref(!props.entryAnimate)
let switchTimer: ReturnType<typeof setTimeout> | undefined

watch(isExpanded, (value) => {
  entered.value = true
  isSwitchingLayout.value = true
  clearTimeout(switchTimer)
  switchTimer = setTimeout(() => (isSwitchingLayout.value = false), 500)

  layout?.setExpanded(value)
  if (value) scrollToBottom(false)
})

// In focused mode the message list is a real scroll container: keep it pinned to the latest
// message when content grows after the fact (e.g. the final markdown render of a reply).
const messagesContent = ref<HTMLElement | null>(null)
let contentObserver: ResizeObserver | null = null

onMounted(() => {
  if (typeof ResizeObserver === 'undefined') return
  contentObserver = new ResizeObserver(() => {
    if (isExpanded.value) scrollToBottom(false)
  })
  watch(messagesContent, (el, previous) => {
    if (previous) contentObserver?.unobserve(previous)
    if (el) contentObserver?.observe(el)
  }, { immediate: true })
})

function scrollToBottom(smooth = true) {
  nextTick(() => {
    const container = messagesScroll.value
    if (!container) return
    container.scrollTo({
      top: container.scrollHeight,
      behavior: smooth ? "smooth" : "auto",
    })
  })
}

function onTypewriterComplete() {
  typewriterComplete.value = true
  scrollToBottom()
}

const sendSuggestion = (text: string) => {
  if (isBusy.value) return;
  typewriterComplete.value = false
  chat.sendMessage({ text });
  scrollToBottom()
};

const hasError = computed(() => chat.status === "error")
const errorText = computed(() => {
  switch (chatErrorKind(chat.error)) {
    case "rate_limited":
      return t("case_study_chat.error_rate_limited")
    case "daily_budget":
      return t("case_study_chat.error_daily_budget")
    default:
      return t("case_study_chat.error")
  }
})

// Resends the last question (and drops a reply that broke off mid-stream).
const retry = () => {
  if (isBusy.value) return;
  typewriterComplete.value = false
  chat.regenerate();
  scrollToBottom()
};

watch(hasError, (value) => {
  if (value) scrollToBottom()
})

const sendMessage = (e?: Event) => {
  e?.preventDefault();
  if (!messageInput.value.trim() || isBusy.value) return;
  typewriterComplete.value = false
  chat.sendMessage({ text: messageInput.value.trim() });
  messageInput.value = "";
  scrollToBottom()
};

watch(
  () => lastMessage.value?.id,
  (id, previousId) => {
    if (!id || id === previousId) return

    const message = chat.messages.find((item) => item.id === id)
    if (message?.role === "assistant") {
      typewriterComplete.value = false
    }

    scrollToBottom()
  },
)

watch(
  () => lastMessage.value ? getTextFromMessage(lastMessage.value) : "",
  () => {
    if (isStreamingAssistant.value) {
      scrollToBottom()
    }
  },
)

watch([inlineSuggestions, isLoadingSuggestions, showInlineSuggestions], () => {
  if (showInlineSuggestions.value) {
    scrollToBottom()
  }
})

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
      onComplete: () => {
        entered.value = true
      },
    })
  }, root.value)
})

onUnmounted(() => {
  ctx?.revert()
  contentObserver?.disconnect()
  clearTimeout(switchTimer)
  layout?.setExpanded(false)
})
</script>

<template>
  <div
    ref="root"
    :data-entry-animate="entryAnimate || undefined"
    :class="[isExpanded ? 'flex-1 min-h-0' : '', entered ? 'is-entered' : '']"
    class="md:sticky bottom-8 z-10 bg-bg flex flex-col h-fit px-8 py-4 gap-4 shadow-child"
  >
    <!-- Scrollable conversation area: messages, typing state, and inline follow-up suggestions. -->
    <div ref="messagesScroll" data-chat-scroll class="flex-1 min-h-0 overflow-y-auto overscroll-contain">
      <div v-if="chat.messages.length === 0" class="h-full" />

      <div v-else ref="messagesContent" class="flex flex-col gap-4">
        <CaseStudyChatMessage
          v-for="(message, index) in chat.messages"
          :key="message.id"
          :message="message"
          :animate="message.role === 'assistant' && index === chat.messages.length - 1"
          :is-streaming="message.role === 'assistant' && index === chat.messages.length - 1 && isStreamingAssistant"
          @complete="index === chat.messages.length - 1 ? onTypewriterComplete() : undefined"
        />

        <!-- Temporary assistant typing bubble shown before a streamed reply has visible text. -->
        <div
          v-if="showLoadingBubble"
          class="flex flex-col gap-1 items-start message-enter"
        >
          <p class="label-sm text-black/50">
            {{ $t("case_study_chat.clone") }}
          </p>
          <div class="flex items-center gap-1.5 py-2 px-1">
            <span class="size-1.5 rounded-full bg-black/30 animate-[bounce_1s_infinite]" />
            <span class="size-1.5 rounded-full bg-black/30 animate-[bounce_1s_0.2s_infinite]" />
            <span class="size-1.5 rounded-full bg-black/30 animate-[bounce_1s_0.4s_infinite]" />
          </div>
        </div>

        <!-- The request failed (server error, network, ...): say so instead of silently dropping the reply. -->
        <div
          v-if="hasError"
          role="alert"
          class="flex flex-col gap-1 items-start message-enter"
        >
          <p class="label-sm text-black/50">
            {{ $t("case_study_chat.clone") }}
          </p>
          <p class="body-sm text-black/75">
            {{ errorText }}
          </p>
          <button
            type="button"
            class="link-sm"
            @mousedown.prevent
            @click="retry"
          >
            {{ $t("case_study_chat.retry") }}
          </button>
        </div>

        <!-- Follow-ups sit inline after the last message, except in focused mode where they pin above the textfield. -->
        <CaseStudyChatSuggestions
          v-if="hasSuggestionsBlock && !isExpanded"
          data-shared="suggestions"
          :suggestions="inlineSuggestions"
          :loading="isLoadingSuggestions"
          :disabled="isBusy"
          :skip-enter="isSwitchingLayout"
          @select="sendSuggestion"
        />
      </div>
    </div>

    <!-- Sticky footer: empty-state prompts plus the input form that always stays accessible. -->
    <div class="shrink-0 flex flex-col gap-4">

      <CaseStudyChatSuggestions
        v-if="hasSuggestionsBlock && isExpanded"
        data-shared="suggestions"
        :suggestions="inlineSuggestions"
        :loading="isLoadingSuggestions"
        :disabled="isBusy"
        :skip-enter="isSwitchingLayout"
        @select="sendSuggestion"
      />

      <div
        class="flex flex-col gap-2"
        :data-shared="chat.messages.length === 0 ? 'suggestions' : undefined"
      >
        <template v-if="chat.messages.length === 0">
          <!-- Suggested starter questions for the empty chat state. -->
          <button
            v-for="(suggestion, index) in suggestionList"
            :key="suggestion"
            type="button"
            class="chat-reveal flex w-full items-start gap-2 text-left body-sm text-black/75 hover:text-black transition-colors disabled:opacity-50"
            :class="index < suggestionList.length - 1 ? '' : ''"
            :disabled="isBusy"
            @mousedown.prevent
            @click="sendSuggestion(suggestion)"
          >
            <span class="text-black/40 shrink-0">↳</span>
            <span>{{ suggestion }}</span>
          </button>
        </template>
      </div>

      <!-- Textfield -->
      <form
        data-shared="input"
        class="chat-reveal flex items-center gap-2 p-1 pl-4 bg-[#EBEBEB] rounded-sm shadow-button"
        :class="chat.messages.length === 0 ? '' : ''"
        @submit.prevent="sendMessage"
      >
        <textarea
          ref="messageTextarea"
          v-model="messageInput"
          rows="1"
          :maxlength="CHAT_MESSAGE_MAX_CHARS"
          :placeholder="$t('chat.placeholder')"
          class="resize-none my-1 flex-1 bg-transparent body-sm text-black/75 placeholder:text-black/40 focus:outline-none"
          @keydown.enter.exact.prevent="sendMessage"
          @focus="onInputFocus"
          @blur="onInputBlur"
        />
        <!-- mousedown.prevent keeps the textfield focused (and the keyboard up) when sending. -->
        <button
          type="submit"
          class="flex items-center justify-center aspect-square w-10 mt-auto disabled:opacity-30 transition-colors"
          :disabled="!messageInput.trim() || isBusy"
          :aria-label="$t('case_study_chat.send')"
          @mousedown.prevent
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="size-5 resize-none text-black/50" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
[data-entry-animate]:not(.is-entered) .chat-reveal {
  opacity: 0;
  transform: translateX(-20px);
}

.message-enter {
  animation: message-in 0.35s ease-out both;
}

@keyframes message-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  [data-entry-animate]:not(.is-entered) .chat-reveal {
    opacity: 1;
    transform: none;
  }

  .message-enter {
    animation: none;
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
