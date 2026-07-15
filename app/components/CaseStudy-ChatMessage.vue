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
    <p class="label-sm text-black/50">
      {{ message.role === "user" ? $t("case_study_chat.you") : $t("case_study_chat.clone") }}
    </p>

    <div
      class="body-sm text-black/75"
      :class="message.role === 'user' ? 'text-right' : 'text-left'"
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
