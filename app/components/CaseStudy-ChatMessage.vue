<script setup lang="ts">
import gsap from "gsap";
import type { UIMessage } from "ai";
import type { MDCParserResult } from "@nuxtjs/mdc";
import { parseMarkdown } from "@nuxtjs/mdc/runtime";
import { getTextFromMessage } from "@nuxt/ui/utils/ai";
import { CLONE_LABEL } from "~/settings/copy";

const props = defineProps<{
  message: UIMessage;
  animate?: boolean;
  isStreaming?: boolean;
}>();

const emit = defineEmits<{
  complete: [];
}>();

const isUser = computed(() => props.message.role === "user");
const fullText = computed(() => getTextFromMessage(props.message));
const shouldAnimate = computed(
  () => props.animate && props.message.role === "assistant",
);

const { displayed, isComplete } = useTypewriter(fullText, {
  active: () => props.isStreaming ?? false,
  mode: "word",
});

watch([isComplete, () => props.isStreaming], ([complete, streaming]) => {
  if (complete && shouldAnimate.value && !streaming) {
    emit("complete");
  }
});

const visibleText = computed(() =>
  shouldAnimate.value && !isComplete.value ? displayed.value : fullText.value,
);

// The previous AST stays rendered until the next parse resolves, so the text never blanks out.
const markdown = shallowRef<MDCParserResult | null>(null);
let parseId = 0;

watch(
  visibleText,
  async (text) => {
    if (isUser.value) return;
    const id = ++parseId;
    const result = await parseMarkdown(text);
    if (id === parseId) markdown.value = result;
  },
  { immediate: true },
);

const root = ref<HTMLElement | null>(null);

onMounted(() => {
  if (!isUser.value || !root.value) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.from(root.value, {
    y: 24,
    opacity: 0,
    duration: 0.45,
    ease: "power3.out",
    clearProps: "transform,opacity",
  });
});
</script>

<template>
  <div
    ref="root"
    class="flex flex-col gap-1.5"
    :class="isUser ? 'items-end' : 'items-start message-enter'"
  >
    <p v-if="!isUser" class="msg-speaker">
      {{ CLONE_LABEL }}
    </p>
    <p v-else class="sr-only">You</p>

    <p
      v-if="isUser"
      class="msg-user max-w-[85%] whitespace-pre-wrap"
    >
      {{ fullText }}
    </p>

    <div v-else class="chat-markdown msg-assistant text-left">
      <MDCRenderer v-if="markdown" :body="markdown.body" :data="markdown.data" />
      <p v-else class="whitespace-pre-wrap">{{ visibleText }}</p>
    </div>
  </div>
</template>

<style scoped>
.msg-speaker {
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--cs-ink-3, rgba(0, 0, 0, 0.6));
}

.msg-user {
  padding: 9px 14px;
  border-radius: 16px 16px 4px 16px;
  font-size: 14px;
  line-height: 21px;
  color: var(--cs-ink, #141414);
  background: #EEEDE7;
  box-shadow: inset 0 0 0 0.5px var(--cs-line-strong, #D9D8D2);
  overflow-wrap: anywhere;
}

.msg-assistant {
  font-size: 14px;
  line-height: 22px;
  color: var(--cs-ink-2, rgba(0, 0, 0, 0.72));
  overflow-wrap: anywhere;
}

.chat-markdown :deep(strong) {
  font-weight: 600;
  color: var(--cs-ink, #141414);
}

.chat-markdown :deep(a) {
  color: var(--cs-green, #378137);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.chat-markdown :deep(ul) {
  list-style: disc;
  padding-left: 1.1em;
}

.chat-markdown :deep(ol) {
  list-style: decimal;
  padding-left: 1.3em;
}

.chat-markdown :deep(li)::marker {
  color: rgba(55, 129, 55, 0.7);
}

.chat-markdown :deep(p),
.chat-markdown :deep(ul),
.chat-markdown :deep(ol),
.chat-markdown :deep(li) {
  margin: 0;
  line-height: inherit;
}

.chat-markdown :deep(:is(p, ul, ol) + :is(p, ul, ol)) {
  margin-top: 0.75em;
}

.chat-markdown :deep(li + li) {
  margin-top: 0.25em;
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
  .message-enter {
    animation: none;
  }
}
</style>
