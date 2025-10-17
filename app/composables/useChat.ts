import { nextTick, onMounted } from "vue";
import { Chat } from "@ai-sdk/vue";
import { DefaultChatTransport } from "ai";

// Composable for chat functionality
export const useChat = () => {
  // AI SDK Vue setup
  const chat = new Chat({
    transport: new DefaultChatTransport({
      api: "/api/v1/chat",
    }),
  });

  // Refs
  const messageInput = ref("");
  const messageTextarea = ref();

  // Event Handlers
  const submitMessage = (e: Event) => {
    e.preventDefault();
    if (messageInput.value.trim()) {
      chat.sendMessage({ text: messageInput.value.trim() });
      messageInput.value = "";
    }
  };

  // Auto-resize textarea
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
