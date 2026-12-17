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
    class="flex flex-col gap-1"
    :class="isUser ? 'items-end' : 'items-start message-enter'"
  >
    <p v-if="!isUser" class="label-sm text-black/50">
      {{ CLONE_LABEL }}
    </p>

    <p
      v-if="isUser"
      class="body-sm max-w-[85%] px-4 py-2 rounded-full bg-black/10 italic text-black/50 whitespace-pre-wrap"
    >
      {{ fullText }}
    </p>

    <div v-else class="chat-markdown body-sm text-left text-black/75">
      <MDCRenderer v-if="markdown" :body="markdown.body" :data="markdown.data" />
      <p v-else class="whitespace-pre-wrap">{{ visibleText }}</p>
    </div>
  </div>
</template>

<style scoped>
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
