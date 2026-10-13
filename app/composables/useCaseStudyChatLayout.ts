import type { InjectionKey, Ref } from "vue";

/**
 * Shared layout state between the case study sidebar, its info panel and the chat.
 * `expanded` is true while the chat is in mobile "focused" mode: the textfield is active
 * with an ongoing conversation, so the sidebar fills the viewport to show the chat better.
 */
export interface CaseStudyChatLayout {
  expanded: Readonly<Ref<boolean>>;
  setExpanded: (value: boolean) => void;
}

const caseStudyChatLayoutKey: InjectionKey<CaseStudyChatLayout> = Symbol("case-study-chat-layout");

export function provideCaseStudyChatLayout(): CaseStudyChatLayout {
  const expanded = ref(false);

  const layout: CaseStudyChatLayout = {
    expanded: readonly(expanded),
    setExpanded: (value) => {
      expanded.value = value;
    },
  };

  provide(caseStudyChatLayoutKey, layout);
  return layout;
}

export function useCaseStudyChatLayout(): CaseStudyChatLayout | null {
  return inject(caseStudyChatLayoutKey, null);
}
