<script setup lang="ts">
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getTextFromMessage } from '@nuxt/ui/utils/ai'
import { useChat } from '~/composables/useChat'
import { CHAT_MESSAGE_MAX_CHARS, chatErrorKind } from '~/utils/chatError'
import { CLONE_LABEL } from '~/settings/copy'

gsap.registerPlugin(ScrollTrigger)

const props = withDefaults(defineProps<{
  project: string
  projectSlug?: string
  suggestionsSlug?: string
  entryAnimate?: boolean
  entryDelay?: number
  scrollTrigger?: boolean
}>(), {
  projectSlug: undefined,
  suggestionsSlug: undefined,
  entryAnimate: false,
  entryDelay: 0,
  scrollTrigger: false,
})

const { chat, messageInput, messageTextarea } = useChat(props.projectSlug)

const { suggestionList, isLoadingSuggestions, isBusy } = useChatSuggestions(chat, {
  suggestionsSlug: () => props.suggestionsSlug ?? props.projectSlug,
  projectSlug: () => props.projectSlug,
})

const root = ref<HTMLElement | null>(null)
const messagesScroll = ref<HTMLElement | null>(null)
const typewriterComplete = ref(true)
let ctx: gsap.Context | null = null

const lastMessage = computed(() => chat.messages.at(-1))
const showLoadingBubble = computed(() => {
  if (!isBusy.value) return false
  return !lastMessage.value || lastMessage.value.role === 'user'
})

const isStreamingAssistant = computed(() => {
  return isBusy.value && lastMessage.value?.role === 'assistant'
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
const MOBILE_QUERY = '(width < 48rem)' // below Tailwind `md`
const layout = useCaseStudyChatLayout()
const isInputFocused = ref(false)
const isExpanded = computed(() => isInputFocused.value)

function onInputFocus() {
  isInputFocused.value = window.matchMedia(MOBILE_QUERY).matches
}

function onInputBlur() {
  isInputFocused.value = false
}

// Escape leaves the textfield, which also closes the mobile focused mode.
function onInputEscape() {
  messageTextarea.value?.blur()
}

// Header "Typing…" state and aria-busy on the log: a request is in flight or a reply is still being typed out.
const isReplying = computed(() => {
  if (isBusy.value) return true
  return chat.status !== 'error' && lastMessage.value?.role === 'assistant' && !typewriterComplete.value
})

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
      behavior: smooth ? 'smooth' : 'auto',
    })
  })
}

function onTypewriterComplete() {
  typewriterComplete.value = true
  scrollToBottom()
}

const sendSuggestion = (text: string) => {
  if (isBusy.value) return
  typewriterComplete.value = false
  chat.sendMessage({ text })
  scrollToBottom()
}

const hasError = computed(() => chat.status === 'error')
const errorText = computed(() => {
  switch (chatErrorKind(chat.error)) {
    case 'rate_limited':
      return "You've sent a lot of messages in a short time. Please wait a few minutes and try again."
    case 'daily_budget':
      return 'The clone has answered all the questions it can for today. Come back tomorrow!'
    default:
      return "Sorry, I couldn't answer that. Please try again in a moment."
  }
})

// Resends the last question (and drops a reply that broke off mid-stream).
const retry = () => {
  if (isBusy.value) return
  typewriterComplete.value = false
  chat.regenerate()
  scrollToBottom()
}

watch(hasError, (value) => {
  if (value) scrollToBottom()
})

const sendMessage = (e?: Event) => {
  e?.preventDefault()
  if (!messageInput.value.trim() || isBusy.value) return
  typewriterComplete.value = false
  chat.sendMessage({ text: messageInput.value.trim() })
  messageInput.value = ''
  scrollToBottom()
}

watch(
  () => lastMessage.value?.id,
  (id, previousId) => {
    if (!id || id === previousId) return

    const message = chat.messages.find(item => item.id === id)
    if (message?.role === 'assistant') {
      typewriterComplete.value = false
    }

    scrollToBottom()
  },
)

watch(
  () => lastMessage.value ? getTextFromMessage(lastMessage.value) : '',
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
      y: 0,
      duration: 0.6,
      delay: props.entryDelay,
      stagger: 0.08,
      ease: 'power2.out',
      scrollTrigger: props.scrollTrigger
        ? {
            trigger: root.value,
            start: 'top 85%',
            once: true,
          }
        : undefined,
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
  <section
    ref="root"
    :data-entry-animate="entryAnimate || undefined"
    :aria-label="`Chat with Bastien's AI clone about ${project}`"
    :class="[isExpanded ? 'flex-1 min-h-0' : '', entered ? 'is-entered' : '']"
    class="cs-card chat-card md:sticky md:top-12 md:max-h-[calc(100dvh-6rem)] z-10 flex flex-col h-fit"
  >
    <!-- Header -->
    <header class="chat-reveal chat-header shrink-0 flex items-center justify-between gap-3 px-5 pt-4 pb-3 lg:px-6">
      <div class="flex min-w-0 items-center gap-3">
        <span class="chat-avatar" aria-hidden="true">
          <span class="chat-avatar-pulse" :class="isReplying ? 'is-active' : ''" />
        </span>
        <div class="flex min-w-0 flex-col">
          <h2 class="chat-title">Ask my clone</h2>
          <p class="chat-subtitle truncate">
            <span v-if="isReplying">Typing…</span>
            <span v-else>Answers about {{ project }} and my work</span>
          </p>
        </div>
      </div>
      <!-- Mobile focused mode: an explicit way out besides the keyboard's own button. -->
      <button
        v-if="isExpanded"
        type="button"
        class="chat-done"
        aria-label="Done, close the chat"
        @click="onInputEscape"
      >
        Done
      </button>
    </header>

    <!-- Scrollable conversation area: messages, typing state, and inline follow-up suggestions. -->
    <div
      ref="messagesScroll"
      data-chat-scroll
      role="log"
      aria-live="polite"
      :aria-busy="isReplying"
      aria-label="Conversation"
      class="chat-scroll flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 lg:px-6"
      :class="chat.messages.length ? 'pt-4 pb-2' : ''"
    >
      <div v-if="chat.messages.length === 0" class="h-full" />

      <div v-else ref="messagesContent" class="flex flex-col gap-5">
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
          class="flex flex-col gap-1.5 items-start message-enter"
        >
          <p class="chat-speaker">
            {{ CLONE_LABEL }}
          </p>
          <div class="chat-typing" role="status" aria-label="The clone is typing">
            <span class="animate-[bounce_1s_infinite]" />
            <span class="animate-[bounce_1s_0.2s_infinite]" />
            <span class="animate-[bounce_1s_0.4s_infinite]" />
          </div>
        </div>

        <!-- The request failed (server error, network, ...): say so instead of silently dropping the reply. -->
        <div
          v-if="hasError"
          role="alert"
          class="chat-error flex flex-col gap-2 items-start message-enter"
        >
          <p class="chat-speaker">
            {{ CLONE_LABEL }}
          </p>
          <p class="chat-error-text">
            {{ errorText }}
          </p>
          <button
            type="button"
            class="chat-chip"
            @mousedown.prevent
            @click="retry"
          >
            <span aria-hidden="true">↻</span>
            Try again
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
    <div
      class="shrink-0 flex flex-col gap-3 px-5 pt-3 pb-5 lg:px-6"
      :class="chat.messages.length ? 'chat-footer' : ''"
    >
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
        v-if="chat.messages.length === 0"
        class="flex flex-col gap-2"
        data-shared="suggestions"
      >
        <!-- Suggested starter questions for the empty chat state. -->
        <p class="chat-reveal chat-speaker">Try asking</p>
        <ul class="flex flex-col items-start gap-2">
          <li v-for="suggestion in suggestionList" :key="suggestion" class="chat-reveal max-w-full">
            <button
              type="button"
              class="chat-chip chat-chip-starter"
              :disabled="isBusy"
              @mousedown.prevent
              @click="sendSuggestion(suggestion)"
            >
              <span aria-hidden="true" class="chat-chip-arrow">↳</span>
              <span>{{ suggestion }}</span>
            </button>
          </li>
        </ul>
      </div>

      <!-- Textfield -->
      <form
        data-shared="input"
        class="chat-reveal chat-input"
        @submit.prevent="sendMessage"
      >
        <label for="case-study-chat-input" class="sr-only">Message the clone</label>
        <textarea
          id="case-study-chat-input"
          ref="messageTextarea"
          v-model="messageInput"
          rows="1"
          :maxlength="CHAT_MESSAGE_MAX_CHARS"
          placeholder="Ask about projects, hobbies..."
          enterkeyhint="send"
          class="resize-none my-1.5 flex-1 min-w-0 bg-transparent focus:outline-none"
          @keydown.enter.exact.prevent="sendMessage"
          @keydown.esc="onInputEscape"
          @focus="onInputFocus"
          @blur="onInputBlur"
        />
        <!-- mousedown.prevent keeps the textfield focused (and the keyboard up) when sending. -->
        <button
          type="submit"
          class="chat-send"
          :disabled="!messageInput.trim() || isBusy"
          aria-label="Send message"
          @mousedown.prevent
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" class="size-4" stroke="currentColor" stroke-width="2.25" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      </form>
      <p class="chat-hint hidden md:block" aria-hidden="true">
        Enter to send · Shift + Enter for a new line
      </p>
    </div>
  </section>
</template>

<style scoped>
[data-entry-animate]:not(.is-entered) .chat-reveal {
  opacity: 0;
  transform: translateY(12px);
}

.chat-header {
  border-bottom: 0.5px solid var(--cs-line, #E6E5E0);
}

.chat-avatar {
  position: relative;
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  background: radial-gradient(circle at 35% 30%, #FFFFFF 0%, #EEF3ED 55%, #DCE7DB 100%);
  box-shadow: 0 0 0 0.5px #CFDDCE, 0 2px 6px -3px rgba(55, 129, 55, 0.35);
}

.chat-avatar-pulse {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--cs-green, #378137);
}

.chat-avatar-pulse.is-active {
  animation: chat-pulse 1.2s ease-in-out infinite;
}

.chat-title {
  font-family: "Instrument Serif", serif;
  font-size: 21px;
  line-height: 24px;
  font-weight: 400;
  color: var(--cs-ink, #141414);
}

.chat-subtitle {
  font-size: 12px;
  line-height: 16px;
  color: var(--cs-ink-3, rgba(0, 0, 0, 0.6));
}

.chat-done {
  flex-shrink: 0;
  min-height: 32px;
  padding: 0 14px;
  border-radius: 999px;
  font-size: 13px;
  line-height: 16px;
  color: var(--cs-ink, #141414);
  background: #FFFFFF;
  box-shadow: 0 0 0 0.5px var(--cs-line-strong, #D9D8D2), 0 2px 6px -4px rgba(0, 0, 0, 0.25);
}

.chat-scroll {
  scrollbar-width: thin;
  scroll-padding-bottom: 16px;
}

.chat-speaker {
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--cs-ink-3, rgba(0, 0, 0, 0.6));
}

.chat-typing {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 10px 14px;
  border-radius: 14px 14px 14px 4px;
  background: #F1F0EB;
  box-shadow: inset 0 0 0 0.5px var(--cs-line, #E6E5E0);
}

.chat-typing span {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.35);
}

.chat-error {
  padding: 12px 14px;
  border-radius: 10px;
  background: #FBF6EE;
  box-shadow: inset 0 0 0 0.5px #EAD9BE;
}

.chat-error-text {
  font-size: 14px;
  line-height: 21px;
  color: var(--cs-ink-2, rgba(0, 0, 0, 0.72));
}

.chat-footer {
  border-top: 0.5px solid var(--cs-line, #E6E5E0);
}

/* Chips: starters, follow-ups (CaseStudy-ChatSuggestions uses the same look) and retry. */
.chat-chip {
  display: inline-flex;
  align-items: flex-start;
  gap: 8px;
  max-width: 100%;
  padding: 7px 12px;
  border-radius: 14px;
  text-align: left;
  font-size: 13px;
  line-height: 18px;
  color: var(--cs-ink-2, rgba(0, 0, 0, 0.72));
  background: #FFFFFF;
  box-shadow: 0 0 0 0.5px var(--cs-line-strong, #D9D8D2), 0 1px 2px rgba(0, 0, 0, 0.04);
  transition: color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease, background-color 0.2s ease;
}

.chat-chip:hover:not(:disabled) {
  color: var(--cs-ink, #141414);
  box-shadow: 0 0 0 1px rgba(55, 129, 55, 0.45), 0 4px 10px -6px rgba(55, 129, 55, 0.4);
  transform: translateY(-1px);
}

.chat-chip:disabled {
  opacity: 0.45;
}

.chat-chip-arrow {
  color: var(--cs-green, #378137);
}

/* Textfield */
.chat-input {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  padding: 4px 4px 4px 14px;
  border-radius: 14px;
  background: #FFFFFF;
  box-shadow: 0 0 0 0.5px var(--cs-line-strong, #D9D8D2), inset 0 1px 2px rgba(0, 0, 0, 0.04);
  transition: box-shadow 0.2s ease;
}

.chat-input:focus-within {
  box-shadow: 0 0 0 1px var(--cs-green, #378137), 0 0 0 4px rgba(55, 129, 55, 0.12);
}

/* The field's ring is drawn by .chat-input:focus-within; the global :focus-visible outline
   (unlayered, so it beats Tailwind's focus:outline-none) would draw a second one inside it. */
.chat-input textarea:focus-visible {
  outline: none;
}

.chat-input textarea {
  /* 16px stops iOS from zooming into the field on focus. */
  font-size: 16px;
  line-height: 22px;
  max-height: 132px;
  color: var(--cs-ink, #141414);
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.chat-input textarea::placeholder {
  color: rgba(0, 0, 0, 0.45);
}

.chat-input textarea::-webkit-scrollbar {
  display: none;
}

@media (min-width: 768px) {
  .chat-input textarea {
    font-size: 14px;
    line-height: 20px;
  }
}

.chat-send {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  color: #FFFFFF;
  background: linear-gradient(180deg, #3F8F3F 0%, #2F722F 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 2px 6px -2px rgba(55, 129, 55, 0.5);
  transition: opacity 0.2s ease, transform 0.2s ease, background 0.2s ease;
}

.chat-send:hover:not(:disabled) {
  transform: translateY(-1px);
}

.chat-send:disabled {
  color: rgba(0, 0, 0, 0.35);
  background: #EFEEE9;
  box-shadow: inset 0 0 0 0.5px var(--cs-line, #E6E5E0);
}

.chat-hint {
  font-size: 11px;
  line-height: 14px;
  color: rgba(0, 0, 0, 0.5);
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

@keyframes chat-pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }

  50% {
    transform: scale(0.6);
    opacity: 0.55;
  }
}

@media (prefers-reduced-motion: reduce) {
  [data-entry-animate]:not(.is-entered) .chat-reveal {
    opacity: 1;
    transform: none;
  }

  .message-enter,
  .chat-avatar-pulse.is-active,
  .chat-typing span {
    animation: none;
  }

  .chat-chip,
  .chat-send {
    transition: none;
  }

  .chat-chip:hover:not(:disabled),
  .chat-send:hover:not(:disabled) {
    transform: none;
  }
}
</style>
