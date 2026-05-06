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
  <div id="top" class="relative overflow-y-auto flex flex-col min-h-screen w-screen p-0 md:p-4 shadow-main bg-body">
    <SectionHeader />

    <div class="grid grid-cols-8 w-full h-auto">
      <!-- Side panel -->
      <div class="span-col-1 flex w-full max-w-[1100px] gap-10 lg:gap-14">
        <aside class="hidden lg:block w-[200px] shrink-0">
          <nav class="box-parent shadow-child sticky top-28 flex flex-col gap-1 p-4">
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

        <main class="span-col-7 flex flex-col flex-1 min-w-0 max-w-[800px] gap-12">
          
          <!-- Hero -->
          <header id="overview" class="flex flex-col gap-4 scroll-mt-28">
            <p class="label-sm text-black/50">Case study</p>
            <h1>Project title</h1>
            <p class="body-md text-black/75">
              One or two sentences that state what you shipped and why it mattered.
            </p>
          </header>

          <!-- Summary -->
          <div id="details" class="box-parent shadow-child scroll-mt-28">
            <div class="box-child-md flex flex-col sm:flex-row sm:flex-wrap gap-6 sm:gap-x-10 sm:gap-y-4">
              <div class="flex flex-col gap-1 min-w-[140px]">
                <p class="label-sm text-black/50">Role</p>
                <p class="body-sm text-black/75">e.g. Product design lead</p>
              </div>
              <div class="flex flex-col gap-1 min-w-[140px]">
                <p class="label-sm text-black/50">Timeline</p>
                <p class="body-sm text-black/75">e.g. Q1–Q2 2025</p>
              </div>
              <div class="flex flex-col gap-1 min-w-[140px]">
                <p class="label-sm text-black/50">Team / client</p>
                <p class="body-sm text-black/75">e.g. In-house squad of 5</p>
              </div>
              <div class="flex flex-col gap-1 min-w-[140px]">
                <p class="label-sm text-black/50">Scope</p>
                <p class="body-sm text-black/75">e.g. Mobile app, design system</p>
              </div>
            </div>
          </div>

          <section id="context" class="flex flex-col gap-4 scroll-mt-28">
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
        </main>
      </div>
    </div>

    <SectionFooter />
  </div>
</template>
