import { nextTick, onMounted, reactive } from "vue";
import { useChat as useAiChat } from "@ai-sdk/vue";
import { DefaultChatTransport } from "ai";

export const useChat = (projectSlug?: string) => {
  // reactive() unwraps the composable's refs, so components read chat.messages and
  // chat.status as plain values, as they did with the Chat class it replaces (issue #61).
  const chat = reactive(
    useAiChat({
      transport: new DefaultChatTransport({
        api: "/api/chat",
        body: projectSlug ? { projectSlug } : {},
      }),
    }),
  );

  const messageInput = ref("");
  const messageTextarea = ref();

  const submitMessage = (e: Event) => {
    e.preventDefault();
    if (messageInput.value.trim()) {
      chat.sendMessage({ text: messageInput.value.trim() });
      messageInput.value = "";
    }
  };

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

  return {
    chat,
    messageInput,
    messageTextarea,
    submitMessage,
    adjustTextareaHeight,
  };
};
