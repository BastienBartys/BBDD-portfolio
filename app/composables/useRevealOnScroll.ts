import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Ref } from "vue";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fades in the `.content-reveal` elements inside `container`, one after the other, the first
 * time the container scrolls into view. Their hidden start state is in `app/styles/main.css`,
 * so they don't flash before the animation runs. Skipped when the visitor prefers reduced motion.
 */
export function useRevealOnScroll(container: Ref<HTMLElement | null>) {
  let ctx: gsap.Context | null = null;

  onMounted(async () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    await nextTick();

    ctx = gsap.context(() => {
      const items = container.value?.querySelectorAll(".content-reveal");
      if (!items?.length || !container.value) return;
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        delay: 0.5,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: container.value,
          start: "top 85%",
          once: true,
        },
      });
    });

    ScrollTrigger.refresh();
  });

  onUnmounted(() => {
    ctx?.revert();
  });
}
