<script setup lang="ts">
import { GroupTabs, ProjectIcon } from '#components'
import { useSitePath } from '~/composables/sitePath'
import { type Film, filmGroups } from '#shared/films'

defineEmits<{ play: [film: Film] }>()

const sitePath = useSitePath()
</script>

<template>
  <section
    id="videos"
    class="report-section"
  >
    <h2 class="section-title">
      Application videos
    </h2>
    <GroupTabs
      v-slot="{ group, active }"
      :groups="filmGroups"
      class="movie-tabs"
      aria-label="Application videos"
    >
      <div
        :id="active ? 'films' : undefined"
        class="gap-x-14px gap-y-22px grid items-start lt-film:(gap-x-9px gap-y-14px grid-cols-2)"
        :class="group.showTitles ? 'grid-cols-3' : 'grid-cols-5'"
      >
        <button
          v-for="film in group.films"
          :key="film.id"
          class="group text-15px leading-[1.45] font-515 media-corner block pressable text-balance lt-desk:text-13px focus-visible:text-link hover:text-link"
          :data-open="film.id"
          aria-haspopup="dialog"
          @click="$emit('play', film)"
        >
          <span class="mb-8px media-corner bg-[#e8edf1] aspect-video block [container-type:inline-size] relative overflow-hidden">
            <img
              loading="lazy"
              class="size-full object-contain motion-safe:([transition:scale_.45s_cubic-bezier(.2,.8,.2,1)] group-hover:scale-104)"
              alt=""
              :src="sitePath(`assets/demos/${film.id}.webp`)"
            >
            <span class="media-badge size-22px pointer-events-none transition-colors duration-200 bottom-9px right-9px group-focus-visible:bg-[#101827cc] group-hover:bg-[#101827cc] [@container(width<250px)]:(size-18px bottom-6px right-6px)">
              <ProjectIcon
                name="play"
                class="size-1/2"
              />
            </span>
          </span>
          <span class="sr-only">Play </span>
          <span
            v-if="group.showTitles"
            class="max-[430px]:(text-12px text-muted font-460 block)"
          >{{ film.title }}<span class="max-[430px]:hidden"> · </span></span>
          {{ film.label }}
        </button>
      </div>
      <p
        :id="active ? 'overview-note' : undefined"
        class="film-intro text-16px text-body prose mt-24px text-center text-pretty lt-film:(text-15px text-left)"
      >
        {{ group.note }}
      </p>
    </GroupTabs>
  </section>
</template>
