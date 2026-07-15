const DEFAULT_CHAR_SPEED = 42;
const DEFAULT_WORD_SPEED = 10;

function getWords(text: string): string[] {
  if (!text) return [];
  return text.match(/\S+\s*/g) ?? [];
}

export function useTypewriter(
  source: MaybeRefOrGetter<string>,
  options?: {
    active?: MaybeRefOrGetter<boolean>;
    speed?: number;
    mode?: "char" | "word";
  },
) {
  const displayed = ref("");
  const isComplete = ref(true);
  let rafId: number | null = null;
  let lastTime = 0;
  let unitAccumulator = 0;
  let visibleUnits = 0;

  const prefersReducedMotion = ref(false);

  onMounted(() => {
    prefersReducedMotion.value = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  function stop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function finishImmediately(target: string) {
    stop();
    displayed.value = target;
    isComplete.value = true;
  }

  function resetProgress() {
    displayed.value = "";
    visibleUnits = 0;
    unitAccumulator = 0;
  }

  function tick(time: number) {
    const target = toValue(source);
    const active = toValue(options?.active) ?? false;
    const mode = options?.mode ?? "char";
    const speed = options?.speed ?? (mode === "word" ? DEFAULT_WORD_SPEED : DEFAULT_CHAR_SPEED);

    if (prefersReducedMotion.value) {
      finishImmediately(target);
      return;
    }

    if (!lastTime) lastTime = time;
    const delta = time - lastTime;
    lastTime = time;
    unitAccumulator += (delta / 1000) * speed;

    if (mode === "word") {
      const words = getWords(target);

      while (unitAccumulator >= 1 && visibleUnits < words.length) {
        unitAccumulator -= 1;
        visibleUnits += 1;
      }

      displayed.value = words.slice(0, visibleUnits).join("");
      isComplete.value = visibleUnits >= words.length && !active;
    } else {
      while (unitAccumulator >= 1 && displayed.value.length < target.length) {
        unitAccumulator -= 1;
        displayed.value = target.slice(0, displayed.value.length + 1);
      }

      isComplete.value = displayed.value.length >= target.length && !active;
    }

    if (!isComplete.value) {
      rafId = requestAnimationFrame(tick);
      return;
    }

    stop();
  }

  function start() {
    stop();
    lastTime = 0;
    isComplete.value = false;
    rafId = requestAnimationFrame(tick);
  }

  watch(
    () => toValue(source),
    (target, previous) => {
      if (!target) {
        resetProgress();
        isComplete.value = !(toValue(options?.active) ?? false);
        stop();
        return;
      }

      if (!previous || target.length < displayed.value.length) {
        resetProgress();
      }

      if (prefersReducedMotion.value) {
        finishImmediately(target);
        return;
      }

      start();
    },
    { immediate: true },
  );

  watch(
    () => toValue(options?.active),
    (active) => {
      if (active === false && displayed.value.length < toValue(source).length) {
        start();
      }
    },
  );

  onUnmounted(stop);

  return {
    displayed,
    isComplete,
  };
}
