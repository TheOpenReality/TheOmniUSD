import { createSharedComposable, noop, useDocumentVisibility, useEventListener, useMediaQuery, useNetwork } from '@vueuse/core'
import { computed, type MaybeRefOrGetter, shallowRef, toRef, watch } from 'vue'

export const useReducedMotion = createSharedComposable(() => useMediaQuery('(prefers-reduced-motion: reduce)'))

export const useMediaPreferences = createSharedComposable(() => {
  const visibility = useDocumentVisibility()
  const reducedMotion = useReducedMotion()
  const { saveData } = useNetwork()

  return {
    pageVisible: computed(() => visibility.value === 'visible'),
    autoplay: computed(() => !reducedMotion.value && !saveData.value),
  }
})

const useCurrentVideo = createSharedComposable(() => shallowRef<HTMLVideoElement | null>(null))

export function useVideoPlayer(target: MaybeRefOrGetter<HTMLVideoElement | null>) {
  const video = toRef(target)
  const { pageVisible } = useMediaPreferences()
  const current = useCurrentVideo()
  const playing = computed(() => !!video.value && current.value === video.value)

  function pause(element = video.value) {
    element?.pause()
    if (current.value === element) current.value = null
  }

  function play() {
    if (pageVisible.value) video.value?.play().catch(noop)
  }

  useEventListener(video, 'play', () => {
    if (playing.value || video.value?.paused) return
    current.value?.pause()
    current.value = video.value
  })
  useEventListener(video, ['pause', 'ended', 'emptied', 'error'], () => {
    if (playing.value && video.value?.paused) current.value = null
  })

  watch(pageVisible, (visible) => {
    if (!visible) pause()
  })
  watch(video, (element, _, onCleanup) => {
    if (element) onCleanup(() => pause(element))
  }, { immediate: true, flush: 'sync' })

  return { playing, play, pause }
}
