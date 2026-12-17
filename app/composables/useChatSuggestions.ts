import type { UIMessage } from "ai";
import { chatSuggestions } from "~/settings/copy";

type ChatLike = {
  messages: UIMessage[];
  status: string;
};

export function useChatSuggestions(
  chat: ChatLike,
  options: {
    suggestionsSlug: MaybeRefOrGetter<string | undefined>;
    /** The case study the chat is on, so follow-ups stay about that project. */
    projectSlug?: MaybeRefOrGetter<string | undefined>;
  },
) {
  const dynamicSuggestions = ref<string[]>([]);
  const isLoadingSuggestions = ref(false);
  let abortController: AbortController | null = null;

  const initialSuggestions = computed(() => {
    const slug = toValue(options.suggestionsSlug);
    return slug ? [...(chatSuggestions[slug] ?? [])] : [];
  });

  const suggestionList = computed(() => {
    if (chat.messages.length === 0) {
      return initialSuggestions.value;
    }
    return dynamicSuggestions.value;
  });

  const isBusy = computed(
    () => chat.status === "streaming" || chat.status === "submitted",
  );

  async function fetchSuggestions() {
    abortController?.abort();
    abortController = new AbortController();

    isLoadingSuggestions.value = true;
    dynamicSuggestions.value = [];

    try {
      const { suggestions } = await $fetch<{ suggestions: string[] }>("/api/chat/suggestions", {
        method: "POST",
        body: {
          messages: chat.messages,
          projectSlug: toValue(options.projectSlug),
        },
        signal: abortController.signal,
      });

      dynamicSuggestions.value = suggestions;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      console.error("Failed to generate chat suggestions:", error);
    } finally {
      isLoadingSuggestions.value = false;
    }
  }

  watch(
    () => chat.status,
    (status, previousStatus) => {
      const wasBusy = previousStatus === "streaming" || previousStatus === "submitted";
      const isReady = status !== "streaming" && status !== "submitted";

      if (!wasBusy || !isReady || chat.messages.length === 0) return;

      const lastMessage = chat.messages.at(-1);
      if (lastMessage?.role === "assistant") {
        fetchSuggestions();
      }
    },
  );

  return {
    suggestionList,
    isLoadingSuggestions,
    isBusy,
  };
}
