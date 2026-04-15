export function useViewportScale(minWidth = 432) {
    const setViewport = () => {
      const viewports = document.querySelectorAll('meta[name="viewport"]')
      if (!viewports.length) return
  
      const width = window.innerWidth
      viewports.forEach(viewport => {
        if (width < minWidth) {
          const scale = width / minWidth
          viewport.setAttribute('content', `width=${minWidth}, initial-scale=${scale}, maximum-scale=${scale}`)
        } else {
          viewport.setAttribute('content', 'width=device-width, initial-scale=1')
        }
      })
    }
  
    onMounted(() => {
      setViewport()
      window.addEventListener('resize', setViewport)
      window.visualViewport?.addEventListener('resize', setViewport)
    })
  
    onUnmounted(() => {
      window.removeEventListener('resize', setViewport)
      window.visualViewport?.removeEventListener('resize', setViewport)
    })
  }