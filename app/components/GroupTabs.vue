<script setup lang="ts" generic="T extends { name: string }">
import { useElementSize, useSwipe } from '@vueuse/core'
import { computed, shallowRef, useTemplateRef } from 'vue'

defineOptions({ inheritAttrs: false })
defineSlots<{ default: (props: { group: T, active: boolean }) => unknown }>()
const props = defineProps<{ groups: readonly [T, ...T[]] }>()

const selected = shallowRef(0)
const displayed = shallowRef(0)
const buttons = useTemplateRef('buttons')
const track = useTemplateRef('track')
const { height } = useElementSize(track)
const positions = shallowRef(new Map([[0, 0]]))
const offset = computed(() => positions.value.get(displayed.value) ?? 0)

useSwipe(track, {
  onSwipeEnd(event, direction) {
    if (event.type !== 'touchend') return
    if (direction === 'left') select(selected.value + 1)
    if (direction === 'right') select(selected.value - 1)
  },
})

function translate(position = 0) {
  return `translateX(${position * 100}%)`
}

function focusTab(index: number) {
  buttons.value?.[index]?.focus({ preventScroll: true })
  select(index)
}

function loadThumbnails(panel: Element) {
  return Promise.allSettled(Array.from(panel.querySelectorAll('img'), (image) => {
    image.loading = 'eager'
    return image.decode?.()
  }))
}

async function select(index: number) {
  if (index === selected.value || !props.groups[index]) return
  selected.value = index
  const panel = track.value?.children[index]
  if (!panel || displayed.value === index) return

  await loadThumbnails(panel)
  const rail = track.value
  if (!rail?.parentElement || selected.value !== index || displayed.value === index) return

  const { left, width } = rail.parentElement.getBoundingClientRect()
  const distance = left - rail.getBoundingClientRect().left
  const visible = new Map([...positions.value].filter(([, x]) => Math.abs(x * width - distance) < width - 1))
  if (!visible.size) visible.set(displayed.value, offset.value)
  if (!visible.has(index)) {
    const adjacent = index > displayed.value
      ? Math.max(...visible.values()) + 1
      : Math.min(...visible.values()) - 1
    visible.set(index, adjacent)
  }
  positions.value = visible
  displayed.value = index
}
</script>

<template>
  <div
    v-bind="$attrs"
    class="mx-auto mb-24px border-4px border-transparent rounded-full bg-[#eff2f6] grid auto-cols-fr grid-flow-col max-w-full w-max relative lt-film:mb-18px"
    role="group"
  >
    <span
      aria-hidden="true"
      class="rounded-full bg-white pointer-events-none [box-shadow:0_1px_4px_#1326441c,0_0_0_1px_#13264408] [transition:transform_.32s_cubic-bezier(.2,.8,.2,1)] inset-y-0 left-0 absolute"
      :style="{ width: `${100 / groups.length}%`, transform: translate(selected) }"
    />
    <button
      v-for="(group, index) in groups"
      ref="buttons"
      :key="group.name"
      type="button"
      class="text-15px text-muted leading-[1.25] font-540 px-18px py-8px rounded-full min-h-36px pressable text-balance relative lt-film:(text-13px px-12px min-h-40px) lt-tiny:(text-12px px-7px) aria-pressed:text-heading hover:text-heading"
      :aria-pressed="selected === index"
      @keydown.left.prevent="focusTab(index - 1)"
      @keydown.right.prevent="focusTab(index + 1)"
      @click="select(index)"
    >
      {{ group.name }}
    </button>
  </div>
  <div
    class="group-window"
    :aria-busy="selected !== displayed"
    :style="{ height: height ? `${height}px` : undefined }"
  >
    <div
      ref="track"
      class="group-track"
      :style="{ transform: translate(-offset) }"
    >
      <div
        v-for="(group, index) in groups"
        :key="group.name"
        class="group-page"
        :inert="index !== displayed"
        :hidden="!positions.has(index)"
        :style="{ transform: translate(positions.get(index)) }"
      >
        <slot
          :group
          :active="index === displayed"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.group-window {
  margin: -8px;
  overflow: clip;
  --slide: .42s cubic-bezier(.25,.75,.25,1);
  transition: height var(--slide);
}

.group-track {
  position: relative;
  touch-action: pan-y pinch-zoom;
  transition: transform var(--slide);
}

.group-page {
  padding: 8px;
}

.group-page[inert] {
  position: absolute;
  inset: 0 0 auto;
}
</style>
