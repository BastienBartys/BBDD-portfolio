<script setup lang="ts">
import { onMounted, onUnmounted, useTemplateRef } from 'vue'

const containerRef = useTemplateRef<HTMLDivElement>('container')

const colors = ['#E5664D', '#F6AA5E', '#FBD051', '#A4BBE4', '#454DEF']

let shader: { dispose: () => void } | null = null

onMounted(async () => {
  const container = containerRef.value
  if (!container) return

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const {
    ShaderMount,
    meshGradientFragmentShader,
    getShaderColorFromString,
    ShaderFitOptions,
  } = await import('@paper-design/shaders')

  shader = new ShaderMount(
    container,
    meshGradientFragmentShader,
    {
      u_colors: colors.map(getShaderColorFromString),
      u_colorsCount: colors.length,
      u_distortion: 0.75,
      u_swirl: 0.35,
      u_grainMixer: 0.12,
      u_grainOverlay: 0.06,
      u_fit: ShaderFitOptions.cover,
      u_scale: 1,
      u_rotation: 0,
      u_offsetX: 0,
      u_offsetY: 0,
      u_originX: 0.5,
      u_originY: 0.5,
      u_worldWidth: 0,
      u_worldHeight: 0,
    },
    {},
    reducedMotion ? 0 : 0.18,
    0,
    1,
    1280 * 720,
  )
})

onUnmounted(() => {
  shader?.dispose()
  shader = null
})
</script>

<template>
  <div ref="container" class="hero-gradient" aria-hidden="true" />
</template>

<style scoped>
.hero-gradient {
  position: absolute;
  inset: 0;
  overflow: hidden;
  border-radius: inherit;
  background: radial-gradient(
    ellipse 250% 100% at 50% 100%,
    #e5664d 0%,
    #f6aa5e 20%,
    #fbd051 40%,
    #a4bbe4 65%,
    #454def 100%
  );
}
</style>
