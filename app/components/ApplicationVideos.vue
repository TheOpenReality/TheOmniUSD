<script setup lang="ts">
import { computed, ref } from 'vue'
import { useSitePath } from '~/composables/sitePath'
import { filmGroups } from '#shared/films'

defineEmits<{ play: [id: string] }>()

const sitePath = useSitePath()
const selected = ref(0)
const group = computed(() => filmGroups[selected.value]!)
</script>

<template>
  <section
    id="videos"
    class="report-section"
  >
    <h2 class="section-title">
      Application videos
    </h2>
    <div
      class="movie-tabs tab-row gap-22px lt-film:(mb-18px gap-x-15px gap-y-9px)"
      role="group"
      aria-label="Application videos"
    >
      <button
        v-for="(tab, index) in filmGroups"
        :key="tab.name"
        class="tab-button lt-film:text-14px"
        :aria-pressed="selected === index"
        @click="selected = index"
      >
        {{ tab.name }}
      </button>
    </div>
    <div
      id="films"
      class="gap-x-14px gap-y-22px grid lt-film:(gap-x-9px gap-y-14px grid-cols-2)"
      :class="selected === 0 ? 'grid-cols-3' : 'grid-cols-5'"
    >
      <button
        v-for="film in group.films"
        :key="film.id"
        class="group text-15px leading-[1.45] font-515 block cursor-pointer lt-film:text-13px"
        :data-open="film.id"
        aria-haspopup="dialog"
        @click="$emit('play', film.id)"
      >
        <span class="mb-7px rounded-5px bg-[#e8edf1] aspect-video block relative overflow-hidden">
          <img
            loading="lazy"
            class="size-full [transition:filter_.2s] object-contain group-hover:brightness-84"
            alt=""
            :src="sitePath(`assets/demos/${film.id}.webp`)"
          >
          <span class="rounded-full bg-[#0d141dbb] grid size-26px bottom-9px left-9px place-items-center absolute">
            <svg
              aria-hidden="true"
              class="size-17px fill-white"
              viewBox="0 0 24 24"
            >
              <path d="M8 5L19 12L8 19Z" />
            </svg>
          </span>
        </span>
        {{ selected === 0 ? `${film.title} · ${film.label}` : film.label }}
      </button>
    </div>
    <p
      id="overview-note"
      class="film-intro text-16px text-body prose mt-24px text-center text-pretty lt-film:(text-15px text-left)"
    >
      {{ group.note }}
    </p>
  </section>
</template>
