<script setup lang="ts">
import SectionFooter from '~/components/Section-Footer.vue';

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
  title: 'Holoffice Case Study · 2022–2025',
  description: 'Redefining the meaning of remote work',
})
</script>

<template>
  <!-- Full page -->
  <div id="top" class="relative flex flex-col w-full p-0 md:p-4 shadow-main">

    <SectionHeader />

    <!-- Main -->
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
              <h1>Redefining the meaning of remote work</h1>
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
          
          <!-- Content -->
          <div class="flex flex-col gap-8 p-4 pt-8">
            <section id="Overview" class="flex flex-col gap-2 scroll-mt-[72px]">
              <p class="label-sm text-black/50">Overview</p>
              <h2>How to go from isolated collaboration to collective participation?</h2>
              <p class="body-md text-black/75">
                Holoffice was originally designed to recreate the feeling of working together remotely through shared digital spaces. While collaboration inside teams worked well, interaction across teams remained limited.
              </p>
            </section>

            <section id="problem" class="flex flex-col scroll-mt-[72px]">
              <p class="label-sm text-black/50">Problem</p>
              <h2>Problem</h2>
              <p class="body-md text-black/75">
                The original VR direction was exciting but impractical for the target audience. Heavy headsets and frequent context switching between VR and desktop workflows created friction, limiting adoption. We needed to preserve the immersive vision while making the experience accessible enough for real daily use by distributed teams.
              </p>
            </section>

            <section id="approach" class="flex flex-col gap-2 scroll-mt-[72px]">
              <h2>Approach</h2>
              <p class="body-md text-black/75">
                We reframed the product around one principle: keep the "being together" feeling, remove the hardware burden.  
            </p>
            <p class="body-md text-black/75">
              My workflow combined product design, UX/UI delivery, and visual communication, with decisions validated directly with the founder and translated quickly into the engineering backlog. The team also dogfooded Holoffice itself for coordination, using tickets and weekly sprints instead of traditional video-call-heavy rituals.
</p>              
            </section>

            <section id="solution" class="flex flex-col gap-2 scroll-mt-[72px]">
              <p class="label-sm text-black/50">Solution</p>
              <h2>Solution</h2>
              <p class="body-md text-black/75">
                The introduction of a new passive feature 
              </p>
            </section>

            <div id="showcase" class="box-parent overflow-hidden shadow-child scroll-mt-[72px]">
              <div class="aspect-video bg-[url('images/alt.jpg')] flex items-center justify-center">
                <p class="label-sm text-black/40">Hero image or embed (replace this block)</p>
              </div>
            </div>

            <section id="outcome" class="flex flex-col gap-2 scroll-mt-[72px]">
              <p class="label-sm text-black/50">Outcome</p>
              <h2>Social behavior first</h2>
              <p class="body-md text-black/75">
                The silos merged into a single environment where colleagues from different teams could now feel that they are part of the same company and collaborate with ease.
              </p>
            </section>

            <div class="box-parent overflow-hidden shadow-child">
              <div class="aspect-video bg-[url('images/alt.jpg')] flex items-center justify-center">
                <p class="label-sm text-black/40">Hero image or embed (replace this block)</p>
              </div>
            </div>

            <section id="reflection" class="flex flex-col gap-2 scroll-mt-[72px]">
              <p class="label-sm text-black/50">Reflection</p>
              <h2>Looking back</h2>
              <p class="body-md text-black/75">These 3 years working at Holoffice were very intense and full of learnings.</p>
              <p class="body-md font-medium text-black mt-2">
                Good product ≠ Sellable product
              </p>
              <p class="body-md text-black/75">
                The lack of sales channels and constant opposition between the founder's and investor's visions drove what could have been an amazing product into the ground.
              </p>
              <p class="body-md font-medium text-black mt-2">
                Measure, Document, Leverage
              </p>
              <p class="body-md text-black/75">
                My biggest mistake while working on this project has been to not measure and document my work enough.
              </p>
            </section>

            <div class="box-parent shadow-child">
              <div class="box-child-md flex flex-col gap-2">
                <p class="label-sm text-black/50">Optional CTA</p>
                <NuxtLink to="/" class="link-sm w-fit">More work on the homepage</NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>

    <SectionFooter />
  </div>
</template>
