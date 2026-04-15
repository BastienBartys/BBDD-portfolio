export function useViewportScale(minWidth = 432) {
    const setViewport = () => {
      const viewport = document.querySelector('meta[name="viewport"]')
      if (!viewport) return
  
      const width = window.innerWidth
      if (width < minWidth) {
        const scale = width / minWidth
        viewport.setAttribute('content', `width=${minWidth}, initial-scale=${scale}, maximum-scale=${scale}`)
      } else {
        viewport.setAttribute('content', 'width=device-width, initial-scale=1')
      }
    }
  
    onMounted(() => {
      setViewport()
      window.addEventListener('resize', setViewport)
    })
  
    onUnmounted(() => {
      window.removeEventListener('resize', setViewport)
    })
  }