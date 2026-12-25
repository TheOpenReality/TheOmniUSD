<script setup lang="ts">
import { computed, onMounted, onBeforeUnmount, ref, useTemplateRef, watch } from 'vue'
import { useSitePath } from '~/composables/sitePath'
import { films } from '#shared/films'

const props = defineProps<{ initialFilm: string }>()
defineEmits<{ close: [] }>()

const sitePath = useSitePath()
const dialog = useTemplateRef('dialog')
const player = useTemplateRef('player')
const index = ref(films.findIndex(film => film.id === props.initialFilm))
const film = computed(() => films[index.value]!)
const title = computed(() => `${film.value.title} · ${film.value.label}`)

function play() {
  player.value?.play().catch(() => {
    // Playback may require a separate tap on the native controls.
  })
}

function step(direction: number) {
  index.value = (index.value + direction + films.length) % films.length
}

function seek(seconds: number) {
  if (!player.value) return
  player.value.pause()
  player.value.currentTime = seconds
}

function onKeydown(event: KeyboardEvent) {
  if (event.target === player.value || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
  event.preventDefault()
  step(event.key === 'ArrowLeft' ? -1 : 1)
}

function onBackdrop(event: MouseEvent) {
  const rect = dialog.value!.getBoundingClientRect()
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)
    dialog.value?.close()
}

onMounted(() => {
  dialog.value?.showModal()
  play()
})
watch(index, play, { flush: 'post' })
onBeforeUnmount(() => player.value?.pause())
</script>

<template>
  <dialog
    id="watch"
    ref="dialog"
    class="text-[#f4f5f8] modal rounded-7px bg-[#111920] max-h-95dvh w-[min(92vw,1170px)] overflow-auto"
    aria-labelledby="watch-title"
    @click.self="onBackdrop"
    @keydown="onKeydown"
    @close="$emit('close')"
  >
    <div class="player-controls">
      <h3
        id="watch-title"
        class="text-18px leading-[1.3] tracking-[-.01em] font-590 text-balance lt-film:text-16px"
      >
        {{ title }}
      </h3>
      <button
        id="exit-film"
        class="player-button"
        aria-label="Close video"
        @click="dialog?.close()"
      >
        ×
      </button>
    </div>
    <video
      ref="player"
      class="rounded-5px bg-black max-h-[min(68vh,68dvh)] w-full aspect-video object-contain"
      controls
      playsinline
      muted
      preload="none"
      :aria-label="title"
      :poster="sitePath(`assets/demos/${film.id}.webp`)"
      :src="sitePath(`assets/demos/${film.id}.mp4`)"
    />
    <div class="player-controls">
      <button
        id="prev-film"
        class="player-button"
        aria-label="Previous video"
        @click="step(-1)"
      >
        ←
      </button>
      <div
        id="markers"
        class="text-14px flex flex-wrap gap-5px items-center justify-center"
      >
        <button
          v-for="[seconds, label] in film.cues"
          :key="seconds"
          class="text-14px text-white leading-[1.2] px-12px py-7px rounded-5px bg-[#2a3b48] cursor-pointer lt-film:(text-12px px-7px) hover:bg-[#385571]"
          :title="`Inspect at ${seconds.toFixed(2)} s`"
          @click="seek(seconds)"
        >
          {{ label }}
        </button>
        <template v-if="!film.cues.length">
          {{ index + 1 }} / {{ films.length }}
        </template>
      </div>
      <button
        id="next-film"
        class="player-button"
        aria-label="Next video"
        @click="step(1)"
      >
        →
      </button>
    </div>
  </dialog>
</template>
