<script setup lang="ts">
import { useElementVisibility } from '@vueuse/core'
import { computed, shallowRef, useTemplateRef, watch } from 'vue'
import { ProjectIcon } from '#components'
import { useMediaPreferences } from '~/composables/media'
import { useSitePath } from '~/composables/sitePath'
import type { FeaturedFilm } from '#shared/films'

const props = defineProps<{ item: FeaturedFilm, paused: boolean, active: boolean }>()
const emit = defineEmits<{ play: [], visible: [inView: boolean], toggle: [], ended: [] }>()
const sitePath = useSitePath()
const preview = useTemplateRef('preview')
const inView = useElementVisibility(useTemplateRef('stage'), { threshold: 0.4 })
const { pageVisible, autoplay } = useMediaPreferences()
const started = shallowRef(false)
const ended = shallowRef(false)
const failed = shallowRef(false)
const running = computed(() => props.active && inView.value && pageVisible.value
  && autoplay.value && !props.paused && !failed.value)
const toggleLabel = computed(() => {
  const action = props.active ? 'Pause' : ended.value ? 'Replay' : 'Resume'
  return action + ' ' + props.item.title.toLowerCase() + ' preview'
})

watch(inView, visible => emit('visible', visible))
watch([preview, running], ([el, run]) => {
  if (!el) return
  if (!run) {
    el.pause()
    return
  }
  if (el.ended) el.currentTime = 0
  el.muted = true
  el.play().catch(() => {
    if (running.value) finish(true)
  })
})

function finish(error = false) {
  failed.value = error
  ended.value = true
  emit('ended')
}

function showPreview() {
  started.value = true
  ended.value = false
}
</script>

<template>
  <div
    ref="stage"
    class="screen media-corner"
    :class="item.kind"
  >
    <button
      type="button"
      class="watch"
      aria-haspopup="dialog"
      :aria-label="'Watch ' + item.title + ', ' + item.film.duration + '. ' + item.question"
      @click="$emit('play')"
    >
      <img
        class="frame"
        loading="lazy"
        :src="sitePath(item.still)"
        alt=""
      >
      <video
        v-if="running || started"
        ref="preview"
        class="frame motion"
        :class="{ visible: started && !ended }"
        :src="sitePath(item.preview)"
        preload="none"
        playsinline
        muted
        aria-hidden="true"
        @playing="showPreview"
        @ended="finish()"
        @error="finish(true)"
      />
      <span class="watch-label">
        <span class="symbol">
          <ProjectIcon
            name="play"
            class="size-42%"
          />
        </span>
        <span>{{ item.title }}</span>
        <span class="runtime">{{ item.film.duration }}</span>
      </span>
    </button>
    <button
      v-if="started && autoplay && !failed"
      type="button"
      class="motion-control"
      :aria-label="toggleLabel"
      :title="toggleLabel"
      @click="$emit('toggle')"
    >
      <svg
        v-if="ended"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="size-18px"
      >
        <path d="M4 10a8 8 0 1 1 2 8M4 4v6h6" />
      </svg>
      <ProjectIcon
        v-else
        :name="active ? 'pause' : 'play'"
        class="size-16px"
      />
    </button>
  </div>
</template>

<style scoped>
.screen {
  --pad: clamp(13px, 1.7vw, 22px);
  width: 100%;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  aspect-ratio: 16/9;
  background: #e6ebec;
  container-type: inline-size;
}
.watch, .frame, .watch::after {
  position: absolute;
  width: 100%;
  height: 100%;
  inset: 0;
}
.frame { object-fit: cover; object-position: 50% 20%; }
.motion { opacity: 0; transition: opacity .52s ease; }
.motion.visible { opacity: 1; }
.watch::after {
  content: '';
  background: linear-gradient(transparent 42%, rgb(9 17 31 / 15%) 57%, rgb(9 17 31 / 79%));
}
.watch:focus-visible { outline-offset: -4px; }
.watch-label, .motion-control {
  display: flex;
  position: absolute;
  align-items: center;
  color: white;
  z-index: 1;
  bottom: var(--pad);
}
.watch-label {
  left: var(--pad);
  gap: clamp(8px, 2.55cqw, 14px);
  font-weight: 590;
  letter-spacing: -.035em;
  font-size: clamp(17px, 5.1cqw, 25px);
}
.symbol, .motion-control {
  display: grid;
  place-items: center;
  border-radius: 50%;
  transition: background .25s, transform .25s, color .25s;
}
.symbol {
  width: clamp(38px, 9cqw, 48px);
  aspect-ratio: 1;
  background: white;
  color: #154cc7;
}
.watch:is(:hover, :focus-visible) .symbol { background: #1e5cd9; color: white; transform: scale(1.06); }
.runtime {
  font-size: clamp(12px, 3.2cqw, 15px);
  font-weight: 500;
  letter-spacing: 0;
  font-variant-numeric: tabular-nums;
  padding-inline-start: clamp(8px, 2.55cqw, 14px);
  border-left: 1px solid #ffffff75;
}
.motion-control {
  top: 12px;
  right: 12px;
  bottom: auto;
  width: 35px;
  height: 35px;
  background: #101b2d75;
  border: 1px solid #ffffff75;
  backdrop-filter: blur(10px);
}
.motion-control:hover { background: #122341aa; }
@media (prefers-reduced-motion: reduce) {
  .motion, .symbol { transition: none; }
}
</style>
