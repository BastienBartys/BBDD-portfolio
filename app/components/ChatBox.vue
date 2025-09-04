<script lang="ts" setup>
// Event Handlers
const handleTextareaKeyPress = (event: KeyboardEvent) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    // submitMessage();
  }
};

const { textarea: messageTextarea, input: messageInput } = useTextareaAutosize();
</script>

<template>
  <div class="relative font-sans h-full flex flex-col">
    <!-- Messages -->
    <div class="flex-1 flex flex-col gap-2 overflow-y-auto p-4">
      <div class="font-sans mt-12">
        <p class="font-bold">Bastien <span class="text-green-500">*</span></p>
        <div class="flex flex-col gap-4 leading-5">
          <p class="mt-2">Hi, I'm Bastien, a freelance 360° designer.</p>
          <p>
            I have a master in product design management (whatever that means) and certificates from one of the best
            business schools in the world.
          </p>
          <p>I love learning new things, testing new tools, and lately, I've been getting into code.</p>
          <p>
            When I'm not designing, you'll find me playing violin, sketching architecture concepts, or overthinking my
            next chess move.
          </p>
          <p>I'm currently open to new opportunities in anything design related.</p>
        </div>
      </div>

      <div class="font-sans">
        <p class="font-bold text-right">Matéo</p>
        <p class="bg-black/80 text-neutral-200 p-2 rounded-lg rounded-tr-none">
          Hi, I'm Bastien, a freelance 360° designer. I have a master in product design management (whatever that means)
          and certificates from one of the best business schools in the world. I love learning new things, testing new
          tools, and lately, I've been getting into code. When I'm not designing, you'll find me playing violin,
          sketching architecture concepts, or overthinking my next chess move. I'm currently open to new opportunities
          in anything design related.
        </p>
      </div>

      <div class="font-sans">
        <p class="font-bold text-right">Matéo</p>
        <p class="bg-black/80 text-neutral-200 p-2 rounded-lg rounded-tr-none">
          Hi, I'm Bastien, a freelance 360° designer. I have a master in product design management (whatever that means)
          and certificates from one of the best business schools in the world. I love learning new things, testing new
          tools, and lately, I've been getting into code. When I'm not designing, you'll find me playing violin,
          sketching architecture concepts, or overthinking my next chess move. I'm currently open to new opportunities
          in anything design related.
        </p>
      </div>

      <!-- Add more messages to test scrolling -->
      <div class="font-sans">
        <p class="font-bold">Bastien <span class="text-green-500">*</span></p>
        <p class="bg-amber-800/50 text-white p-2 rounded-lg rounded-tl-none">
          That's great! What kind of design projects are you most passionate about?
        </p>
      </div>

      <div class="font-sans">
        <p class="font-bold text-right">Matéo</p>
        <p class="bg-black/80 text-neutral-200 p-2 rounded-lg rounded-tr-none">
          I really enjoy working on product interfaces and user experiences. There's something satisfying about solving
          complex user problems with elegant design solutions.
        </p>
      </div>

      <div class="font-sans">
        <p class="font-bold">Bastien <span class="text-green-500">*</span></p>
        <p class="bg-amber-800/50 text-white p-2 rounded-lg rounded-tl-none">
          How did you get into combining design with code?
        </p>
      </div>

      <div class="font-sans">
        <p class="font-bold text-right">Matéo</p>
        <p class="bg-black/80 text-neutral-200 p-2 rounded-lg rounded-tr-none">
          I started learning code to better understand what's possible and to communicate more effectively with
          developers. It's opened up a whole new dimension of creative problem-solving!
        </p>
      </div>

      <div class="font-sans">
        <p class="font-bold">Bastien <span class="text-green-500">*</span></p>
        <p class="bg-amber-800/50 text-white p-2 rounded-lg rounded-tl-none">
          That's a smart approach. Do you have a portfolio I could check out?
        </p>
      </div>

      <div class="font-sans">
        <p class="font-bold text-right">Matéo</p>
        <p class="bg-black/80 text-neutral-200 p-2 rounded-lg rounded-tr-none">
          Absolutely! I'd be happy to share some of my recent work. I've been focusing on SaaS interfaces and mobile app
          design lately.
        </p>
      </div>
    </div>

    <!-- Input Box -->
    <div class="flex-shrink-0 pb-20 flex flex-col items-center w-full p-4">
      <div
        class="flex flex-col bg-white p-4 pb-2 rounded-2xl w-full border-[2px] border-neutral-300 shadow-xl shadow-black/30"
      >
        <div ref="target">
          <textarea
            ref="messageTextarea"
            v-model="messageInput"
            type="text"
            placeholder="Ask about projects, hobbies..."
            class="w-full resize-none text-gray-900 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none min-h-10 placeholder:font-medium"
            @keypress="handleTextareaKeyPress"
          ></textarea>
        </div>

        <div class="flex w-full justify-end">
          <button
            class="hover:bg-gray-200 bg-neutral-300 inset-shadow-xs inset-shadow-white shadow-xs shadow-black hover:text-gray-900 rounded-md p-[9px] transition-all ease-in-out"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="size-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>

      <div
        class="flex w-fit rounded-b-lg pt-2 px-2 py-[5px] font-sans text-[10px] text-white/50 bg-black/80 mateo-shadow"
      >
        Thanks to my friend <span class="text-white/75">&nbsp;@Matéo&nbsp;</span>who helped me build this.
      </div>
    </div>
  </div>
</template>
