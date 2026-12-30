<script setup lang="ts">
import gsap from "gsap";
import { getProject } from "~/settings/projects";

const props = defineProps<{
  slug: string;
}>();

const project = getProject(props.slug);

const title = computed(() => project?.previewTitle ?? project?.title ?? "");
const company = computed(() => project?.previewClient ?? project?.company ?? "");
const hasPreview = computed(() => Boolean(project?.previewIntro?.length));

// Rows of the facts list; the stack is shown as tags.
const facts = computed(() => {
  if (!project) return [];
  return [
    { label: "Client", lines: [company.value] },
    { label: "Timeline", lines: [project.date] },
    { label: "Team", lines: project.previewTeam ?? [] },
    { label: "Role", lines: project.previewRole ?? [] },
    { label: "Scope", lines: project.previewScope ?? [] },
  ].filter((fact) => fact.lines.length && fact.lines.some(Boolean));
});

// While the chat is in mobile focused mode, only the title stays visible.
const layout = useCaseStudyChatLayout();
const compact = computed(() => layout?.expanded.value ?? false);

const panelRef = ref<HTMLElement | null>(null);
const revealed = ref(false);
let ctx: gsap.Context | null = null;

onMounted(async () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealed.value = true;
    return;
  }

  await nextTick();

  ctx = gsap.context(() => {
    const infoItems = panelRef.value?.querySelectorAll(".info-reveal");
    if (infoItems?.length) {
      gsap.to(infoItems, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        stagger: 0.04,
        ease: "power2.out",
        onComplete: () => {
          revealed.value = true;
        },
      });
    } else {
      revealed.value = true;
    }
  }, panelRef.value ?? undefined);
});

onUnmounted(() => {
  ctx?.revert();
});
</script>

<template>
  <section
    v-if="hasPreview && project"
    ref="panelRef"
    data-info-panel
    aria-labelledby="case-study-title"
    class="cs-card info-card relative z-5 flex flex-col w-full h-fit"
    :class="[
      revealed ? 'is-revealed' : '',
      compact ? 'panel-compact items-center text-center gap-0 px-6 py-3' : 'gap-5 p-6 lg:p-8',
    ]"
  >
    <div
      class="flex w-full items-center justify-between gap-4 overflow-hidden"
      :class="compact ? 'h-0 opacity-0 pointer-events-none' : ''"
      :aria-hidden="compact || undefined"
    >
      <p class="info-reveal info-kicker">
        <span class="info-dot" aria-hidden="true" />
        Case study
      </p>
      <NuxtLink
        to="/#work"
        class="info-reveal info-close"
        aria-label="Close case study and go back to all work"
        :tabindex="compact ? -1 : undefined"
      >
        Close <span aria-hidden="true">×</span>
      </NuxtLink>
    </div>

    <h1 id="case-study-title" class="info-reveal info-title" :class="compact ? 'justify-center' : ''">
      <span
        data-shared="title"
        class="inline-block"
        :class="compact ? 'text-[20px] leading-[24px]' : 'text-[30px] leading-[36px] lg:text-[34px] lg:leading-[40px]'"
      >
        {{ title }}
      </span>
    </h1>

    <div
      class="flex flex-col gap-5 overflow-hidden"
      :class="compact ? 'h-0 opacity-0 pointer-events-none' : ''"
      :aria-hidden="compact || undefined"
    >
      <div class="flex flex-col gap-3">
        <p
          v-for="(paragraph, index) in project.previewIntro"
          :key="index"
          class="info-reveal info-intro"
          :class="index === 0 ? 'info-lead' : ''"
        >
          {{ paragraph }}
        </p>
      </div>

      <dl class="info-facts">
        <div
          v-for="fact in facts"
          :key="fact.label"
          class="info-reveal info-row"
        >
          <dt class="info-label">{{ fact.label }}</dt>
          <dd class="info-value">
            <template v-for="(line, index) in fact.lines" :key="line">
              <br v-if="index > 0" />
              {{ line }}
            </template>
          </dd>
        </div>

        <div v-if="project.previewStack?.length" class="info-reveal info-row">
          <dt class="info-label">Stack</dt>
          <dd class="info-value">
            <ul class="flex flex-wrap gap-1.5" aria-label="Tools">
              <li v-for="tool in project.previewStack" :key="tool" class="info-tag">{{ tool }}</li>
            </ul>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
/* Don't take the chat's space when the sidebar fills the viewport. */
.panel-compact {
  flex-grow: 0;
  flex-shrink: 0;
}

.info-kicker {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  line-height: 16px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--cs-green, #378137);
}

.info-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--cs-green, #378137);
  box-shadow: 0 0 0 3px var(--cs-green-soft, #E7EFE6);
}

.info-close {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  font-size: 12px;
  line-height: 16px;
  color: var(--cs-ink-3, rgba(0, 0, 0, 0.6));
  box-shadow: 0 0 0 0.5px var(--cs-line-strong, #D9D8D2);
}

.info-close:hover {
  color: var(--cs-ink, #141414);
  background: rgba(0, 0, 0, 0.03);
}

/* Flex: the global h1 line-height (main.css) must not add a strut around the title. */
.info-title {
  display: flex;
  font-family: "Instrument Serif", serif;
  font-weight: 400;
  color: var(--cs-ink, #141414);
  text-wrap: balance;
}

.info-intro {
  font-size: 14px;
  line-height: 22px;
  color: var(--cs-ink-2, rgba(0, 0, 0, 0.72));
  text-wrap: pretty;
}

.info-lead {
  font-size: 15px;
  line-height: 24px;
  color: var(--cs-ink, #141414);
}

.info-facts {
  display: flex;
  flex-direction: column;
  border-top: 0.5px solid var(--cs-line, #E6E5E0);
}

.info-row {
  display: grid;
  grid-template-columns: minmax(5rem, 1fr) 2.6fr;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 0.5px solid var(--cs-line, #E6E5E0);
}

.info-label {
  font-size: 12px;
  line-height: 20px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--cs-ink-3, rgba(0, 0, 0, 0.6));
}

.info-value {
  font-size: 13px;
  line-height: 20px;
  color: var(--cs-ink-2, rgba(0, 0, 0, 0.72));
}

.info-tag {
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 12px;
  line-height: 18px;
  color: var(--cs-ink-2, rgba(0, 0, 0, 0.72));
  background: #F1F0EB;
  box-shadow: inset 0 0 0 0.5px var(--cs-line, #E6E5E0);
}

.info-reveal {
  opacity: 0;
  transform: translateY(16px);
}

.is-revealed .info-reveal {
  opacity: 1;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .info-reveal {
    opacity: 1;
    transform: none;
  }
}
</style>
