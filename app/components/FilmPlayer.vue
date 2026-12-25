<script setup lang="ts">
import { useCycleList } from '@vueuse/core'
import { computed, shallowRef, useTemplateRef } from 'vue'
import { InlineVideo, MediaDialog, ProjectIcon } from '#components'
import { type Film, films, filmTitle, trainingFilms } from '#shared/films'

const props = defineProps<{ initialFilm: Film }>()
defineEmits<{ close: [] }>()

const player = useTemplateRef('player')
const training = trainingFilms.some(film => film.id === props.initialFilm.id)
const playlist = training ? trainingFilms : films
const { state: requested, next } = useCycleList(shallowRef(playlist), { initialValue: props.initialFilm })
const film = shallowRef(props.initialFilm)
const position = computed(() => playlist.indexOf(film.value) + 1)
const loading = computed(() => requested.value !== film.value)
const path = computed(() => `assets/${training ? 'videos' : 'demos'}/${requested.value.id}`)
const title = computed(() => filmTitle(film.value))
const inspectedTime = shallowRef<number>()
const direction = shallowRef(1)
let pendingSteps = 0
let pauseOnArrival = false

function step(delta: number) {
  pendingSteps = (pendingSteps + delta) % playlist.length
  if (!pendingSteps || player.value?.sliding) return
  pauseOnArrival = delta === 0 && !player.value?.playing
  direction.value = Math.sign(pendingSteps)
  next(pendingSteps)
  pendingSteps = 0
  inspectedTime.value = undefined
}

function showFilm() {
  film.value = requested.value
  if (pauseOnArrival) player.value?.pause()
}

function seek(seconds: number) {
  pendingSteps = 0
  player.value?.seek(seconds)
  inspectedTime.value = seconds
}

function revealCue(event: FocusEvent) {
  if (event.target instanceof HTMLElement && event.target.matches(':focus-visible'))
    event.target.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}
</script>

<template>
  <MediaDialog
    id="watch"
    v-slot="{ close }"
    kind="video"
    :count="playlist.length"
    class="animate-modal"
    :style="{ '--film-ratio': training ? 8 / 3 : 16 / 9 }"
    aria-labelledby="watch-title"
    @step="step"
    @close="$emit('close')"
  >
    <div class="film-card rounded-20px bg-white min-w-0 w-full shadow-[0_12px_48px_-8px_#0003,0_2px_8px_#0000000d] overflow-clip lt-film:rounded-16px">
      <InlineVideo
        ref="player"
        class="film-frame"
        :label="title"
        :path
        :style="{ '--slide-from': `${direction * 100}%` }"
        play-on-open
        @slide-start="showFilm"
        @slide-end="step(0)"
        @play="inspectedTime = undefined"
      />
      <div class="film-toolbar text-ink pl-24px pr-14px flex gap-18px items-center justify-between lt-film:(pl-14px pr-10px gap-10px)">
        <div class="film-info flex gap-16px min-w-0 items-center lt-film:gap-10px">
          <h3
            id="watch-title"
            class="text-16px leading-tight tracking-[-.022em] font-580 shrink-0 whitespace-nowrap lt-film:text-14px"
            :class="{
              '[@container(width<750px)]:sr-only': film.cues.length > 1,
              '[@container(width<300px)]:sr-only': film.cues.length === 1,
            }"
            aria-live="polite"
          >
            <span class="[@container(width<450px)]:sr-only">{{ film.title }} · </span>{{ film.label }}
          </h3>
          <div
            id="markers"
            :key="film.id"
            class="text-muted flex gap-5px items-center tabular-nums"
            :aria-busy="loading"
            @focusin="revealCue"
            @keydown.left.right="player?.focus()"
          >
            <button
              v-for="[seconds, label] in film.cues"
              :key="seconds"
              class="text-13px text-ink leading-none font-500 px-12px rounded-9px bg-surface shrink-0 h-34px min-w-34px pressable whitespace-nowrap lt-film:(text-12px px-9px) aria-[current=true]:(text-white bg-ink hover:bg-ink) hover:bg-[#e8e8ed]"
              :aria-current="inspectedTime === seconds"
              :disabled="loading"
              :title="`Inspect at ${seconds.toFixed(2)} s`"
              @click="seek(seconds)"
            >
              {{ label }}
            </button>
            <span
              v-if="!film.cues.length"
              class="text-14px leading-16px pl-16px border-l border-[#dedee2] whitespace-nowrap lt-film:(text-13px pl-10px)"
            >{{ position }} / {{ playlist.length }}</span>
          </div>
        </div>
        <button
          id="exit-film"
          class="text-[#414145] rounded-full bg-surface shrink-0 grid size-36px pressable place-items-center relative active:bg-[#e1e1e6] hover:bg-[#e8e8ed] after:(content-empty absolute -inset-4px)"
          autofocus
          aria-label="Close video"
          @click="close"
        >
          <ProjectIcon
            name="close"
            class="size-19px [stroke-width:2.25]"
          />
        </button>
      </div>
    </div>
  </MediaDialog>
</template>

<style scoped>
#watch[open] {
  --toolbar-height: 64px;
  container-type: inline-size;
  width: min(1170px, 100vw - 144px, (100dvh - var(--toolbar-height) - 32px) * var(--film-ratio));
}

.film-card {
  grid-area: 1 / 1 / 2 / -1;
  width: round(down, 100%, 1px);
}

.film-frame {
  aspect-ratio: var(--film-ratio);
}

#watch .film-frame:focus-visible {
  outline-offset: -3px;
}

.film-toolbar {
  height: var(--toolbar-height);
}

.film-info:has(button) {
  flex: 1;
  justify-content: space-between;
}

#markers:has(button) {
  overflow-x: auto;
  overscroll-behavior-inline: contain;
  scrollbar-width: none;
  padding: 6px;
  margin-inline: -6px;
  scroll-padding-inline: 6px;
  mask-image: linear-gradient(to right, transparent, black 6px, black calc(100% - 6px), transparent);
}

@container (width < 390px) {
  #markers {
    gap: 4px;
  }

  #markers button {
    padding-inline: 5px;
  }
}

@media (max-width: 780px) {
  #watch[open] {
    --toolbar-height: 56px;
  }
}

@media (max-width: 760px) and (orientation: portrait), (max-width: 520px) {
  #watch[open] {
    width: min(93vw, (100dvh - var(--toolbar-height) - 78px) * var(--film-ratio));
  }
}
</style>
