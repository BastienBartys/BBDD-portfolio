<script setup lang="ts">
import SectionFooter from '~/components/Section-Footer.vue';
import { nextTick } from 'vue'

const { data: checkResult } = await useFetch<{ authenticated: boolean }>('/api/holoffice/check')
const isAuthenticated = ref(checkResult.value?.authenticated ?? false)
const password = ref('')
const error = ref(false)
const loading = ref(false)
const scrollContainer = ref<HTMLElement | null>(null)

async function focusScrollContainer() {
  await nextTick()
  scrollContainer.value?.focus()
}

async function handleSubmit() {
  loading.value = true
  error.value = false
  try {
    const res = await $fetch<{ success: boolean }>('/api/holoffice/auth', {
      method: 'POST',
      body: { password: password.value },
    })
    if (res.success) {
      isAuthenticated.value = true
    } else {
      error.value = true
    }
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (isAuthenticated.value) {
    focusScrollContainer()
  }
})

watch(isAuthenticated, (authed) => {
  if (authed) {
    focusScrollContainer()
  }
})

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
  description: 'Redefining the meaning of remote work',
})

</script>

<template>
  <div
    ref="scrollContainer"
    data-scroll-container="true"
    tabindex="0"
    class="overflow-y-auto flex flex-col w-screen h-screen bg-body focus:outline-none"
  >
    <!-- Password Modal -->
    <div
      v-if="!isAuthenticated"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
    >
      <div class="flex flex-col gap-6 w-full max-w-[400px] p-8 bg-[#F0F0F0] shadow-child">
        <h2>{{ $t('holoffice.modal_title') }}</h2>
        <form class="flex flex-col gap-4" @submit.prevent="handleSubmit">
          <input
            v-model="password"
            type="password"
            :placeholder="$t('holoffice.placeholder')"
            class="w-full px-3 py-2 bg-transparent border-b border-[#378137] outline-none body-sm"
            autofocus
          />
          <p v-if="error" class="body-sm text-red-500">{{ $t('holoffice.error') }}</p>
          <button
            type="submit"
            :disabled="loading"
            class="w-full py-2 text-sm font-medium text-white bg-[#378137] rounded cursor-pointer hover:bg-[#2d6b2d] disabled:opacity-50"
          >
            {{ loading ? '...' : $t('holoffice.submit') }}
          </button>
        </form>
      </div>
    </div>

    <!-- Page Content (visible only after auth) -->
    <template v-if="isAuthenticated">
  <!-- Full page -->
  <div id="top" class="relative flex flex-col w-full p-0 md:p-4 shadow-main">

    <SectionHeader />

    <!-- Content -->
    <div class="box-parent flex flex-col lg:grid grid-cols-8 w-full">
      <!-- Side panel -->
        <aside class="hidden col-span-1 box-parent lg:flex w-full h-auto">
          <nav class="sticky top-4 flex flex-col w-full h-fit gap-1 p-4">
            <!-- Go back link -->
            <NuxtLink to="/#projects" class="link-sm w-fit">← Back to home</NuxtLink>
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
            <h1>Redefining the meaning of remote work</h1>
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
              Holoffice started as a VR coworking concept and later evolved into a desktop platform built for remote teams. The ambition was to recreate the feeling of a real office online: spontaneous dialogue, shared presence, and day-to-day collaboration without relying on constant calls. I joined a small, technical team as the only designer and worked closely with the founder and engineers through weekly sprint cycles.
            </p>
          </section>

          <section id="problem" class="flex flex-col gap-4 scroll-mt-28">
            <h2>Problem</h2>
            <p class="body-md text-black/75">
              The original VR direction was exciting but impractical for the target audience. Heavy headsets and frequent context switching between VR and desktop workflows created friction, limiting adoption. We needed to preserve the immersive vision while making the experience accessible enough for real daily use by distributed teams.
            </p>
          </section>

          <section id="approach" class="flex flex-col gap-4 scroll-mt-28">
            <h2>Approach</h2>
            <p class="body-md text-black/75">
              We reframed the product around one principle: keep the "being together" feeling, remove the hardware burden. My workflow combined product design, UX/UI delivery, and visual communication, with decisions validated directly with the founder and translated quickly into the engineering backlog. The team also dogfooded Holoffice itself for coordination, using tickets and weekly sprints instead of traditional video-call-heavy rituals.
            </p>
          </section>

          <section id="solution" class="flex flex-col gap-4 scroll-mt-28">
            <h2>Solution</h2>
            <p class="body-md text-black/75">
              We pivoted from a VR-first product to a desktop experience that kept the core mission intact. I designed the main interaction patterns, interface system, and user-facing flows that supported everyday remote collaboration, while also owning adjacent assets like branding, pitch decks, and communication visuals. This created a consistent product language from in-app experience to external storytelling, helping the team align around a clearer and more scalable direction.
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
              The pivot made Holoffice significantly more usable and realistic for remote teams than the original concept. Internally, we moved from an ambitious but constrained idea to a product direction that could actually fit daily workflows and support iterative delivery. Beyond product output, the experience strengthened my ability to defend design choices in a technical environment and operate with high ownership across multiple design surfaces.
            </p>
          </section>

          <section id="reflection" class="flex flex-col gap-4 scroll-mt-28">
            <h2>Reflection</h2>
            <p class="body-md text-black/75">
              This project taught me that strong product vision must be matched by aligned long-term strategy and execution channels. With more time and resources, I would focus less on adding features and more on subtle presence cues that make remote interaction feel naturally human. I also learned a hard business lesson: innovation alone is not enough without a mature go-to-market and sales structure.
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
  </div>
</template>