import { useDocumentVisibility } from '@vueuse/core'
import { onMounted, onUnmounted, type Ref, watch } from 'vue'

export function saveDataEnabled() {
  return (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
}

// A clip may start automatically once. Scrolling it back into view should
// respect a visitor who paused it or already watched it.
export function useInlineVideos(main: Ref<HTMLElement | null>) {
  let observer: IntersectionObserver | undefined
  onMounted(() => {
    if (!('IntersectionObserver' in window)) return
    const started = new WeakSet<HTMLVideoElement>()
    observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        const video = target as HTMLVideoElement
        if (!isIntersecting) video.pause()
        if (intersectionRatio < 0.5 || !video.hasAttribute('data-loop') || started.has(video)) continue
        if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches || saveDataEnabled()) continue
        started.add(video)
        video.play().catch(() => {})
      }
    }, { threshold: [0, 0.5] })
    for (const video of main.value?.querySelectorAll('video') ?? [])
      observer.observe(video)
  })
  onUnmounted(() => observer?.disconnect())
  watch(useDocumentVisibility(), (visibility) => {
    if (visibility === 'hidden')
      document.querySelectorAll('video').forEach(video => video.pause())
  })
}
