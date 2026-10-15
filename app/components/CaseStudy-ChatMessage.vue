<script setup lang="ts">
import type { UIMessage } from "ai";
import { getTextFromMessage } from "@nuxt/ui/utils/ai";

const props = defineProps<{
  message: UIMessage;
  animate?: boolean;
  isStreaming?: boolean;
}>();

const emit = defineEmits<{
  complete: [];
}>();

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
</script>

<template>
  <div
    class="flex flex-col gap-1 message-enter"
    :class="message.role === 'user' ? 'items-end' : 'items-start'"
  >
    <p v-if="message.role !== 'user'" class="label-sm text-black/50">
      {{ $t("case_study_chat.clone") }}
    </p>

    <div
      class="body-sm"
      :class="message.role === 'user'
        ? 'max-w-[85%] px-4 py-2 rounded-full bg-black/10 italic text-black/50'
        : 'text-left text-black/75'"
    >
      <template v-if="message.role === 'user' || !shouldAnimate || isComplete">
        <MDC :value="fullText" :cache-key="message.id" unwrap="p" />
      </template>
      <p v-else class="whitespace-pre-wrap">
        {{ displayed }}
      </p>
    </div>
  </div>
</template>

<style scoped>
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
