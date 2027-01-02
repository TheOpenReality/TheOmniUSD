<script setup lang="ts">
import { useElementVisibility } from '@vueuse/core'
import { computed, shallowRef, useTemplateRef, watch } from 'vue'
import { ProjectIcon } from '#components'
import { useMediaPreferences } from '~/composables/media'
import { useSitePath } from '~/composables/sitePath'
import { showcaseFilm } from '#shared/films'
import { collection } from '#shared/images'

const props = defineProps<{ paused: boolean }>()
defineEmits<{ play: [], enlarge: [] }>()
const sitePath = useSitePath()
const preview = useTemplateRef('preview')
const inView = useElementVisibility(useTemplateRef('stage'), { threshold: 0.25 })
const { pageVisible, autoplay } = useMediaPreferences()
const enabled = shallowRef<boolean>()
const ended = shallowRef(false)
const visible = shallowRef(false)
const failed = shallowRef(false)
const active = computed(() => inView.value && pageVisible.value && !props.paused
  && !ended.value && !failed.value && (enabled.value ?? autoplay.value))

watch([preview, active], ([el, run]) => {
  if (!el) return
  if (run) {
    el.muted = true
    el.play().catch(() => {
      if (active.value) enabled.value = false
    })
  }
  else el.pause()
})

function toggle() {
  if (ended.value && preview.value) preview.value.currentTime = 0
  enabled.value = !active.value
  ended.value = false
}
</script>

<template>
  <section
    id="showcase"
    ref="stage"
    aria-label="Asset showcase"
    class="mt-36px scroll-mt-28px lt-article:mt-26px"
  >
    <div class="screen media-corner">
      <button
        type="button"
        class="watch"
        aria-haspopup="dialog"
        :aria-label="'Watch the asset showcase, ' + showcaseFilm.duration"
        @click="$emit('play')"
      >
        <img
          class="frame"
          loading="lazy"
          :src="sitePath('assets/film/showcase-preview.webp')"
          alt=""
        >
        <video
          v-if="inView || visible"
          ref="preview"
          class="frame motion"
          :class="{ visible: visible && !ended && !failed }"
          :src="sitePath('assets/film/showcase-intro.mp4')"
          preload="none"
          playsinline
          muted
          aria-hidden="true"
          @playing="visible = true"
          @ended="ended = true"
          @error="failed = true"
        />
        <span class="watch-label">
          <span class="symbol">
            <ProjectIcon
              name="play"
              class="size-42%"
            />
          </span>
          <span>Asset showcase</span>
          <span class="runtime">{{ showcaseFilm.duration }}</span>
        </span>
      </button>
      <button
        v-if="!failed"
        type="button"
        class="motion-control"
        :aria-label="active ? 'Pause preview' : ended ? 'Replay preview' : 'Play preview'"
        :title="active ? 'Pause preview' : ended ? 'Replay preview' : 'Play preview'"
        @click="toggle"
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
    <div class="foot">
      <span>From a wind-up toy to a library of moving parts.</span>
      <button
        type="button"
        class="collection"
        :data-enlarge="collection.id"
        aria-label="View 45 assets at full resolution"
        aria-haspopup="dialog"
        @click="$emit('enlarge')"
      >
        <img
          :src="sitePath('assets/collection.webp')"
          loading="lazy"
          alt=""
        >
        View 45 assets
        <ProjectIcon
          name="zoom"
          class="size-16px"
        />
      </button>
    </div>
  </section>
</template>

<style scoped>
.screen {
  --pad: clamp(16px, 3vw, 34px);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  aspect-ratio: 2.22;
  background: #e6ebec;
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
  background: linear-gradient(transparent 53%, rgb(11 20 37 / 10%) 65%, rgb(11 20 37 / 72%));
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
  gap: clamp(10px, 1.45vw, 18px);
  font-weight: 590;
  letter-spacing: -.035em;
  font-size: clamp(19px, 2.55vw, 30px);
}
.symbol, .motion-control {
  border-radius: 50%;
  display: grid;
  place-items: center;
  transition: background .25s, transform .25s, color .25s;
}
.symbol {
  width: clamp(42px, 5vw, 58px);
  aspect-ratio: 1;
  background: white;
  color: #154cc7;
}
.watch:is(:hover, :focus-visible) .symbol { background: #1e5cd9; color: white; transform: scale(1.06); }
.runtime {
  font-size: clamp(12px, 1.35vw, 15px);
  font-weight: 500;
  letter-spacing: 0;
  font-variant-numeric: tabular-nums;
  padding-inline-start: clamp(10px, 1.45vw, 18px);
  border-left: 1px solid #ffffff75;
}
.motion-control {
  right: var(--pad);
  bottom: calc(var(--pad) + (clamp(42px, 5vw, 58px) - 40px) / 2);
  width: 40px;
  height: 40px;
  background: #101b2d66;
  border: 1px solid #ffffff75;
  backdrop-filter: blur(10px);
}
.motion-control:hover { background: #122341aa; }
.foot, .collection { display: flex; align-items: center; }
.foot { justify-content: space-between; margin-top: 9px; gap: 8px; font-size: 15px; color: #535e6d; }
.collection { gap: 8px; min-height: 40px; color: #164fbe; font-size: 14px; font-weight: 560; }
.collection img { width: 64px; border-radius: 4px; }
.collection:hover { text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 700px) {
  .screen { aspect-ratio: 1.48; }
  .foot { margin-top: 5px; justify-content: center; }
  .foot > span { display: none; }
  .watch::after { background: linear-gradient(transparent 47%, rgb(11 20 37 / 76%)); }
}
@media (max-width: 365px) {
  .screen { --pad: 11px; }
  .watch-label { font-size: 17px; gap: 7px; }
}
@media (prefers-reduced-motion: reduce) {
  .motion, .symbol { transition: none; }
}
</style>
