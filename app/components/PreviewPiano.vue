<script setup lang="ts">
import { clamp, useInterval } from '@vueuse/core'
import { computed, shallowRef, watch, watchEffect } from 'vue'

const props = defineProps<{ count: number, active: boolean, hovered: boolean }>()
const index = defineModel<number>('index', { required: true })

const keys = Array.from({ length: 52 }, (_, i) => i < 51 && ![1, 4].includes(i % 7))
const pointer = shallowRef<number>()
const held = computed(() => props.hovered || pointer.value !== undefined)
const ticksPerScene = 52
const { counter, pause, resume, reset } = useInterval(100, {
  controls: true,
  immediate: false,
  callback(tick) {
    if (tick === ticksPerScene) index.value = (index.value + 1) % props.count
  },
})

const litKey = computed(() => {
  if (pointer.value !== undefined) return Math.round(pointer.value * (keys.length - 1))
  if (props.hovered) return Math.round((index.value + 0.5) * keys.length / props.count)
  if (!props.active) return -1
  return Math.floor((index.value + counter.value / ticksPerScene) * keys.length / props.count)
})

watch([index, held], reset)
watchEffect(() => {
  if (props.active && !held.value) resume()
  else pause()
})

function select(event: PointerEvent) {
  if (!event.isPrimary) return
  const { left, width } = (event.currentTarget as HTMLElement).getBoundingClientRect()
  pointer.value = clamp((event.clientX - left) / width, 0, 1)
  index.value = Math.min(props.count - 1, Math.floor(pointer.value * props.count))
}
</script>

<template>
  <div
    class="piano flex gap-1px h-31px w-[clamp(280px,27vw,440px)] cursor-ew-resize [touch-action:pan-y_pinch-zoom] items-start relative lt-wide:(h-24px w-54vw) before:(content-empty inset-x-0 absolute -inset-y-8px)"
    aria-hidden="true"
    @pointermove="select"
    @pointerdown="select"
    @pointercancel="pointer = undefined"
    @pointerleave="pointer = undefined"
  >
    <i
      v-for="(hasBlackKey, key) in keys"
      :key="key"
      class="piano-key"
      :class="{ black: hasBlackKey, lit: key === litKey }"
    />
  </div>
</template>
