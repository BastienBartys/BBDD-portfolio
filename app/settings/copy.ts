// Chat copy used in more than one place. The site is English only (issue #22); copy used
// once lives in its component. The clone answers in the visitor's language on its own.

/** Label above the clone's messages. */
export const CLONE_LABEL = "Clone";

/**
 * The questions offered before the first message on each case study, keyed by the
 * project's slug in projects.ts (and PROJECT_SLUGS). tests/content.test.ts checks every
 * project has some.
 */
export const chatSuggestions: Record<string, readonly string[]> = {
  holoffice: [
    "What does Holoffice do?",
    "What problem existed?",
    "How was this a meaningful challenge?",
  ],
  seve: [
    "What does Sève do?",
    "What problem did you solve?",
    "What was your role?",
  ],
  "debby-drago": [
    "What is Debby Drago?",
    "How did you approach the branding?",
    "What was the biggest design challenge?",
  ],
  armoni: [
    "What is ARMoni?",
    "What problem does it solve?",
    "What was your role?",
  ],
  nozaiko: [
    "What is Nozaiko?",
    "What problem does it solve?",
    "What was your role?",
  ],
  nippit: [
    "What is Nippit?",
    "How does the workflow work?",
    "What was your role?",
  ],
  tastd: [
    "What is TASTd?",
    "What can you do in the app?",
    "What was your role?",
  ],
  "tree-of-chess": [
    "What is Tree of Chess?",
    "How does the 3D tree work?",
    "What was your role?",
  ],
};
