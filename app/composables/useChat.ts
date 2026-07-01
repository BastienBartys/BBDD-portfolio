import { nextTick, onMounted } from "vue";
import { Chat } from "@ai-sdk/vue";
import { DefaultChatTransport } from "ai";

export const useChat = (projectSlug?: string) => {
  const chat = new Chat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
      body: projectSlug ? { projectSlug } : {},
    }),
  });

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
