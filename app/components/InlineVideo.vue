<script setup lang="ts">
import { useEventListener, useIntersectionObserver } from '@vueuse/core'
import { computed, shallowRef, useTemplateRef, watch } from 'vue'
import { ProjectIcon } from '#components'
import { useReducedMotion, useVideoPlayer } from '~/composables/media'
import { useSitePath } from '~/composables/sitePath'

const props = defineProps<{ path: string, label: string, loop?: boolean, playOnOpen?: boolean }>()
const emit = defineEmits<{ play: [], slideStart: [], slideEnd: [] }>()

const sitePath = useSitePath()
const reducedMotion = useReducedMotion()
const toggle = useTemplateRef('toggle')
const video = shallowRef<HTMLVideoElement | null>(null)
const { playing, play, pause } = useVideoPlayer(video)
const displayed = shallowRef(props.path)
const sliding = shallowRef(false)
const changing = computed(() => props.playOnOpen && displayed.value !== props.path)
const sources = computed(() => changing.value ? [props.path, displayed.value] : [props.path])

function bindVideo(element: unknown) {
  if (element instanceof HTMLVideoElement) video.value = element
}

function startSlide() {
  if (!changing.value || sliding.value) return
  emit('slideStart')
  if (reducedMotion.value) finishSlide()
  else sliding.value = true
}

function finishSlide() {
  displayed.value = props.path
  sliding.value = false
  emit('slideEnd')
}

if (props.playOnOpen) {
  watch(video, (element, _, onCleanup) => {
    if (!element) return
    play()
    if (!changing.value || !element.requestVideoFrameCallback) return
    const frame = element.requestVideoFrameCallback(startSlide)
    onCleanup(() => element.cancelVideoFrameCallback(frame))
  }, { flush: 'post' })

  useEventListener(video, ['loadeddata', 'pause', 'error'], () => {
    const element = video.value
    if (!element) return
    if (element.error || (element.readyState >= 2 && (element.paused || !element.requestVideoFrameCallback)))
      startSlide()
  })
}
else {
  useIntersectionObserver(video, ([entry]) => {
    if (!entry?.isIntersecting) pause()
  })
}

function seek(seconds: number) {
  if (!video.value) return
  pause()
  video.value.currentTime = seconds
}

defineExpose({ seek, playing, pause, sliding, focus: () => toggle.value?.focus({ preventScroll: true }) })
</script>

<template>
  <button
    ref="toggle"
    class="video-toggle w-full block cursor-pointer relative overflow-hidden"
    :class="{ 'clip-video': !playOnOpen }"
    type="button"
    :aria-label="`${playing ? 'Pause' : 'Play'} ${label}`"
    @click="playing ? pause() : play()"
  >
    <span
      class="video-track pointer-events-none inset-0 absolute"
      :class="{ sliding }"
      @transitionend.self="finishSlide"
      @transitioncancel.self="finishSlide"
    >
      <video
        v-for="(source, index) in sources"
        :key="source"
        :ref="index === 0 ? bindVideo : undefined"
        class="size-full inset-0 absolute object-contain"
        playsinline
        muted
        :preload="playOnOpen ? 'auto' : 'none'"
        :loop
        aria-hidden="true"
        :poster="sitePath(`${source}.webp`)"
        :src="sitePath(`${source}.mp4`)"
        @play="emit('play')"
      />
    </span>
    <span
      class="video-symbol media-badge bottom-16px right-16px lt-article:(bottom-12px right-12px)"
      :class="{ playing: playing || changing }"
    >
      <ProjectIcon
        :name="playing ? 'pause' : 'play'"
        class="size-20px"
      />
    </span>
  </button>
</template>

<style scoped>
.video-track video:first-child:not(:only-child) {
  left: var(--slide-from);
}

.video-track.sliding {
  transform: translateX(calc(-1 * var(--slide-from)));
  transition: transform .38s cubic-bezier(.25,.75,.25,1);
}

.video-symbol {
  width: 44px;
  height: 44px;
  transition: opacity .2s, scale .25s, background-color .2s;
}

.playing {
  opacity: 0;
}

.video-toggle:focus-visible .video-symbol {
  opacity: 1;
}

@media (hover: hover) {
  .video-toggle:hover .video-symbol {
    opacity: 1;
    background-color: #101827cc;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .video-toggle:active .video-symbol {
    scale: .92;
    transition-duration: .09s;
  }
}
</style>
