<script setup lang="ts">
const toc = [
  { id: 'overview', label: 'Overview' },
  { id: 'details', label: 'Details' },
  { id: 'context', label: 'Context' },
  { id: 'problem', label: 'Problem' },
  { id: 'approach', label: 'Approach' },
  { id: 'solution', label: 'Solution' },
  { id: 'showcase', label: 'Showcase' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'reflection', label: 'Reflection' },
] as const

useSeoMeta({
  title: 'Case study · Project title',
  description: 'Short summary for search and social previews.',
})
</script>

<template>
  <!-- Full page -->
  <div id="top" class="relative flex flex-col w-full p-0 md:p-4 shadow-main">

    <SectionHeader />

    <!-- Content -->
    <div class="box-parent flex flex-col lg:grid grid-cols-8 w-full">
      <!-- Side panel -->
        <aside class="hidden col-span-1 box-parent lg:flex w-full h-auto">
          <nav class="sticky top-4 flex flex-col w-full h-fit gap-1 p-4">
            <!-- Go back link -->
            <NuxtLink to="/" class="link-sm w-fit">← Back to home</NuxtLink>
            <!-- Anchor links -->
            <a
              v-for="item in toc"
              :key="item.id"
              :href="`#${item.id}`"
              class="label-sm text-black/55 py-1.5 border-l-2 border-transparent pl-3 -ml-px hover:text-black/90 hover:border-[#378137]/40 transition-[color,border-color] duration-200"
            >
              {{ item.label }}
            </a>
          </nav>
        </aside>

        <main class="col-span-6 flex flex-col items-center">
          <div class="flex flex-col max-w-[1040px] w-full">
            <!-- Hero -->
            <div id="overview" class="box-parent flex flex-col gap-2 p-4">
            <NuxtLink to="/" class="link-sm w-fit mb-4">← back to home</NuxtLink>
            <p class="label-sm text-black/50">Holoffice · 2022–2025</p>
            <h1 class="text-[clamp(2rem,3.5vw,4rem)]">Redefining the meaning of remote work</h1>
          </div>
            <!-- <img src="/images/alt.jpg" alt="" class="aspect-video w-full min-h-0 object-cover shadow-child"/> -->
          <div class="box-parent bg-body p-4">  
            <video class="aspect-video w-full min-h-0 object-cover shadow-child" autoplay muted loop playsinline preload="metadata">
              <source src="/videos/holoffice.mp4" type="video/mp4" />
            </video>
            <!-- Summary -->
            <div id="details" class="grid grid-cols-2 auto-rows-min bg-bg p-4 gap-4 shadow-child">
              <div class="flex flex-col gap-1 h-fit">
                <p class="label-sm text-black/50">Role</p>
                <p class="body-md text-black/75">Product Designer</p>
              </div>
              <div class="flex flex-col gap-1 h-fit">
                <p class="label-sm text-black/50">Scope</p>
                <p class="body-md text-black/75">UX/UI design</p>
              </div>
              <div class="col-span-2 flex flex-col gap-1 h-fit w-full">
                <p class="label-sm text-black/50">Team</p>
                <div class="flex gap-2 items-center">
                  <p class="body-md text-black/75">1 CEO</p>
                  <p class="body-sm text-black/25">|</p>
                  <p class="body-md text-black/75">3 Engineers</p>
                  <p class="body-sm text-black/25">|</p>
                  <p class="body-md text-black/75">1 Designer (me)</p>
                </div>
              </div>
            </div>
          </div>

          <section id="context" class="flex flex-col gap-4 mt-8">
            <p class="label-sm text-black/50">Overview</p>
            <h2>Context</h2>
            <p class="body-md text-black/75">
              Situate the reader: company, product, audience, and what was happening before you got involved.
            </p>
          </section>

          <section id="problem" class="flex flex-col gap-4 scroll-mt-28">
            <h2>Problem</h2>
            <p class="body-md text-black/75">
              The tension you were asked to resolve — user pain, business risk, or constraint. Be specific.
            </p>
          </section>

          <section id="approach" class="flex flex-col gap-4 scroll-mt-28">
            <h2>Approach</h2>
            <p class="body-md text-black/75">
              How you framed the work: research, workshops, principles, or experiments. What did you prioritize and why?
            </p>
          </section>

          <section id="solution" class="flex flex-col gap-4 scroll-mt-28">
            <h2>Solution</h2>
            <p class="body-md text-black/75">
              What you designed or shipped. Walk through the core flows, decisions, and trade-offs — not only the final UI.
            </p>
          </section>

          <div id="showcase" class="box-parent overflow-hidden shadow-child scroll-mt-28">
            <div class="aspect-video bg-bg flex items-center justify-center">
              <p class="label-sm text-black/40">Hero image or embed (replace this block)</p>
            </div>
          </div>

          <section id="outcome" class="flex flex-col gap-4 scroll-mt-28">
            <h2>Outcome</h2>
            <p class="body-md text-black/75">
              Qualitative and quantitative results if you can share them. If numbers are confidential, describe impact in plain language.
            </p>
          </section>

          <section id="reflection" class="flex flex-col gap-4 scroll-mt-28">
            <h2>Reflection</h2>
            <p class="body-md text-black/75">
              What you would do differently, what you learned, or how the work evolved after launch.
            </p>
          </section>

          <div class="box-parent shadow-child">
            <div class="box-child-md flex flex-col gap-2">
              <p class="label-sm text-black/50">Optional CTA</p>
              <NuxtLink to="/" class="link-sm w-fit">More work on the homepage</NuxtLink>
            </div>
          </div>
          </div>
        </main>
    </div>

    <SectionFooter />
  </div>
</template>
