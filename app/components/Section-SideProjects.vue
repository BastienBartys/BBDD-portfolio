<script setup lang="ts">
import { projects } from "../settings/projects";

// Personal Work (Figma frames): the side projects as a row of cards in a tray that
// scrolls sideways, the next card peeking at the edge. They are still real project
// entries (AI-clone context, chat suggestions); their case study pages stay hidden
// until they have real content (issue #70).
const sideProjects = [...projects]
    .filter((project) => project.isSideProject)
    .sort((a, b) => a.homeOrder - b.homeOrder);

// Touch and trackpads scroll the row natively. A mouse can also drag it; a drag does
// not count as a click on the card under the pointer.
const rail = ref<HTMLElement | null>(null);
let drag: { x: number; scrollLeft: number; moved: boolean } | null = null;
let swallowClick = false;

function onPointerDown(event: PointerEvent) {
    if (event.pointerType !== "mouse" || event.button !== 0 || !rail.value) return;
    drag = { x: event.clientX, scrollLeft: rail.value.scrollLeft, moved: false };
}

function onPointerMove(event: PointerEvent) {
    const el = rail.value;
    if (!drag || !el) return;
    const dx = event.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 6) return;
    if (!drag.moved) {
        drag.moved = true;
        el.classList.add("is-dragging");
        el.setPointerCapture(event.pointerId);
    }
    el.scrollLeft = drag.scrollLeft - dx;
}

function onPointerUp() {
    const el = rail.value;
    if (!drag || !el) return;
    const moved = drag.moved;
    drag = null;
    if (!moved) return;
    // Let snapping pick the nearest card again, and swallow the click this drag ends with.
    el.classList.remove("is-dragging");
    swallowClick = true;
    setTimeout(() => (swallowClick = false), 0);
}

function onClickCapture(event: MouseEvent) {
    if (!swallowClick) return;
    event.preventDefault();
    event.stopPropagation();
}
</script>

<template>
    <section v-if="sideProjects.length" id="more-work" aria-labelledby="more-work-title" class="flex flex-col gap-4 lg:gap-8">
        <ItemSectionHeading eyebrow="Side projects & experiments" title="Personal Work" heading-id="more-work-title" />

        <div
            ref="rail"
            data-reveal
            class="side-rail"
            @pointerdown="onPointerDown"
            @pointermove="onPointerMove"
            @pointerup="onPointerUp"
            @pointercancel="onPointerUp"
            @click.capture="onClickCapture"
        >
            <ItemSideProject v-for="project in sideProjects" :key="project.slug" :project="project" />
        </div>
    </section>
</template>
