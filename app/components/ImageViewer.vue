<script setup lang="ts">
import { useCycleList, useSwipe } from '@vueuse/core'
import { shallowRef, useTemplateRef } from 'vue'
import { MediaDialog, ProjectIcon } from '#components'
import { useReducedMotion } from '~/composables/media'
import { useSitePath } from '~/composables/sitePath'
import { imageGroup, type ProjectImage } from '#shared/images'

const props = defineProps<{ image: ProjectImage }>()
defineEmits<{ close: [] }>()

const sitePath = useSitePath()
const frame = useTemplateRef('frame')
const pictures = useTemplateRef('pictures')
const reducedMotion = useReducedMotion()
const images = imageGroup(props.image)
const { index: requested, next } = useCycleList(images.map(image => image.id), { initialValue: props.image.id })
const current = shallowRef(requested.value)
const direction = shallowRef(1)
const failed = shallowRef(false)
let moving = false
let queued = 0

const timing = { duration: 380, easing: 'cubic-bezier(.25,.75,.25,1)' }

function slide(from: HTMLImageElement, to: HTMLImageElement) {
  const width = (image: HTMLImageElement) => Number.parseFloat(getComputedStyle(image).width)
  const offset = (width(from) - width(to)) * direction.value / 2
  if (offset) {
    const shift = `translateX(${offset}px)`
    from.parentElement?.animate({ transform: ['none', shift] }, timing)
    to.parentElement?.animate({ transform: [shift, 'none'] }, timing)
  }
  const transform = ['none', `translateX(${-direction.value * 100}%)`]
  return Promise.allSettled([from, to].map(image => image.animate({ transform }, timing).finished))
}

async function step(delta: number) {
  queued = (queued + delta) % images.length
  if (moving) return
  moving = true
  while (queued && pictures.value) {
    direction.value = Math.sign(queued)
    next(queued)
    queued = 0
    failed.value = false
    const outgoing = pictures.value[current.value]
    const picture = pictures.value[requested.value]
    if (!outgoing || !picture || outgoing === picture) continue

    try {
      await picture.decode()
    }
    catch {
      failed.value = true
      continue
    }
    if (frame.value && !reducedMotion.value) await slide(outgoing, picture)
    current.value = requested.value
  }
  moving = false
}

useSwipe(frame, {
  onSwipeEnd(event, swipe) {
    if (event.type !== 'touchend') return
    if (swipe === 'left') step(1)
    if (swipe === 'right') step(-1)
  },
})
</script>

<template>
  <MediaDialog
    v-slot="{ close }"
    kind="image"
    :count="images.length"
    class="image-viewer"
    aria-label="Expanded image"
    @step="step"
    @close="$emit('close')"
  >
    <button
      type="button"
      aria-label="Close image"
      class="player-button right-20px top-20px fixed z-1 lt-film:(right-12px top-12px)"
      autofocus
      @click="close"
    >
      <ProjectIcon
        name="close"
        class="size-19px [stroke-width:2.25]"
      />
    </button>
    <div
      ref="frame"
      class="image-frame rounded-16px grid cursor-zoom-out place-items-center relative animate-modal lt-film:rounded-12px"
      :style="{ '--offset': `${direction * 100}%` }"
      @click="close"
    >
      <div
        v-for="(item, index) in images"
        :key="item.id"
        class="[border-radius:inherit] [grid-area:1/1] overflow-clip"
        :class="{ invisible: index !== current && index !== requested }"
      >
        <img
          ref="pictures"
          class="relative"
          :aria-hidden="index !== current"
          :src="sitePath(`assets/${item.id}.webp`)"
          :alt="item.alt"
          draggable="false"
        >
      </div>
      <span
        v-if="failed"
        class="text-14px text-white px-3 py-1 rounded-8px bg-black/70 bottom-12px left-12px absolute"
        role="status"
      >Image unavailable</span>
    </div>
    <span
      v-if="images.length > 1"
      class="sr-only"
      role="status"
    >{{ images[current]?.alt }}, {{ current + 1 }} of {{ images.length }}</span>
  </MediaDialog>
</template>

<style scoped>
.image-frame {
  touch-action: pan-y pinch-zoom;
  filter: drop-shadow(0 12px 24px #0003);
}

.image-frame img {
  max-width: 94vw;
  max-height: 86dvh;
}

.image-frame img[aria-hidden="true"] {
  left: var(--offset);
}

.image-viewer:not(.multiple)[open] {
  display: grid;
  height: 100dvh;
  grid-template-rows: minmax(72px, 1fr) auto 1fr;
}

.image-viewer:not(.multiple) .image-frame {
  grid-row: 2;
}

.image-viewer:not(.multiple) img {
  max-height: min(86dvh, 100dvh - 96px);
}

.multiple .image-frame img {
  max-width: calc(100vw - 144px);
}

.multiple .image-frame {
  grid-area: 1 / 1 / 2 / -1;
}

@media (max-width: 760px) and (orientation: portrait), (max-width: 520px) {
  .image-viewer.multiple[open] {
    padding-top: 54px;
  }

  .multiple .image-frame img {
    max-width: 94vw;
    max-height: calc(100dvh - 144px);
  }
}
</style>
