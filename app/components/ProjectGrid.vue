<script setup lang="ts">
import { ref } from "vue";

const projects = ref([
  {
    id: 1,
    name: "E-Commerce Platform",
    description: "Full-stack online store with payment integration",
    tags: ["React", "Node.js", "MongoDB"],
    iconKey: "Globe",
    color: "bg-blue-500",
  },
  {
    id: 2,
    name: "Task Management App",
    description: "Collaborative project management tool",
    tags: ["Next.js", "TypeScript", "Prisma"],
    iconKey: "Folder",
    color: "bg-green-500",
  },
  {
    id: 3,
    name: "AI Chat Interface",
    description: "Conversational AI with natural language processing",
    tags: ["Python", "TensorFlow", "FastAPI"],
    iconKey: "MessageCircle",
    color: "bg-purple-500",
  },
  {
    id: 4,
    name: "Mobile Weather App",
    description: "Real-time weather tracking with location services",
    tags: ["React Native", "Expo", "Weather API"],
    iconKey: "Smartphone",
    color: "bg-orange-500",
  },
  {
    id: 5,
    name: "Data Visualization Dashboard",
    description: "Interactive charts and analytics platform",
    tags: ["D3.js", "React", "PostgreSQL"],
    iconKey: "Database",
    color: "bg-indigo-500",
  },
  {
    id: 6,
    name: "Design System Library",
    description: "Reusable UI components and design tokens",
    tags: ["Storybook", "CSS", "Figma"],
    iconKey: "Palette",
    color: "bg-pink-500",
  },
  {
    id: 7,
    name: "Code Editor Extension",
    description: "VS Code plugin for enhanced productivity",
    tags: ["TypeScript", "VS Code API", "Node.js"],
    iconKey: "Code",
    color: "bg-red-500",
  },
  {
    id: 8,
    name: "Blockchain Wallet",
    description: "Secure cryptocurrency wallet application",
    tags: ["Solidity", "Web3.js", "React"],
    iconKey: "Database",
    color: "bg-yellow-500",
  },
]);
</script>

<template>
  <!-- Grid master frame -->
  <div id="Master frame" class="relative flex flex-1 inset-0">

    <!-- Wrapper for z-index -->
    <div id="content-wrapper" class="w-full p-4 z-10 overflow-auto overlay-scroll">
      <!-- Grid Style -->  
      <div class="aspect-square grid grid-cols-8 grid-rows-8">
        <!-- Project Card Wrapper -->
        <div v-for="project in projects" :key="project.id" class="flex col-span-2 row-span-2 p-1 w-full h-full">
            <!-- Project Card Style -->
            <div class="relative flex bg-[#f5f5f5] bg-opacity-50 w-full h-full rounded-lg shadow-card p-4">
              <div class="flex items-start">
                <h3 class="font-sans text-md text-black/60 leading-[20px]">
                  {{ project.name }}
                </h3>
                <p class="text-sm text-black/60 leading-relaxed font-sans">
                  {{ project.description }}
                </p>
                <div class="absolute flex shadow-screen"></div>
              </div>
            </div>
          </div>
      </div>
    </div>
      <!-- Background - behind everything -->
      <div id="added-background" class="absolute -z-10 inset-0 bg-[#ebebeb] mix-blend-luminosity"></div>
  </div>
</template>
