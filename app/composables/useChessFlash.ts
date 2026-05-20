/**
 * Homepage chess intro — content stays hidden until the flash completes.
 */
export function useChessFlash() {
  const showChessFlash = ref(true)
  const pageRevealed = ref(false)

  useHead({
    htmlAttrs: {
      class: computed(() => (pageRevealed.value ? undefined : 'chess-flash-lock')),
    },
  })

  function onChessFlashDone() {
    showChessFlash.value = false
    pageRevealed.value = true
    if (import.meta.client) {
      document.documentElement.classList.remove('chess-flash-lock')
      document.documentElement.style.overflow = ''
    }
  }

  return { showChessFlash, pageRevealed, onChessFlashDone }
}
