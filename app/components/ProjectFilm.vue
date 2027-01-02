<script setup lang="ts">
import { useEventListener } from '@vueuse/core'
import { computed, onMounted, shallowRef, useTemplateRef } from 'vue'
import { MediaDialog, ProjectIcon } from '#components'
import { useVideoPlayer } from '~/composables/media'
import { useSitePath } from '~/composables/sitePath'
import { projectFilm, showcaseFilm } from '#shared/films'

const props = defineProps<{ showcase?: boolean, startAt?: number }>()
const film = props.showcase ? showcaseFilm : projectFilm
defineEmits<{ close: [] }>()

const sitePath = useSitePath()
const video = useTemplateRef('video')
const { play, pause } = useVideoPlayer(video)
const time = shallowRef(0)
const captions = shallowRef(!!props.showcase)
const failed = shallowRef(false)
const { chapters } = film
const chapter = computed(() => chapters.findLast(item => item.start <= time.value) ?? chapters[0])

onMounted(() => {
  const track = video.value?.textTracks[0]
  if (track && props.showcase) track.mode = 'showing'
  if (props.startAt) seek(props.startAt)
  else play()
})

useEventListener(() => video.value?.textTracks, 'change', () => {
  captions.value = video.value?.textTracks[0]?.mode === 'showing'
})

function toggleCaptions() {
  const track = video.value?.textTracks[0]
  if (track) track.mode = captions.value ? 'disabled' : 'showing'
}

function seek(seconds: number) {
  if (!video.value) return
  video.value.currentTime = seconds
  play()
}

function timestamp(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
</script>

<template>
  <MediaDialog
    v-slot="{ close }"
    kind="video"
    :count="1"
    class="project-film animate-modal"
    :aria-label="showcase ? 'TheOmniUSD asset showcase' : 'TheOmniUSD project overview'"
    @close="pause(); $emit('close')"
  >
    <div class="text-white rounded-18px bg-[#11151e] shadow-2xl overflow-hidden">
      <video
        ref="video"
        class="bg-black w-full aspect-video block"
        :poster="sitePath(film.poster)"
        :src="sitePath(film.video)"
        controls
        playsinline
        :aria-label="showcase ? 'Asset showcase with English subtitles' : 'TheOmniUSD project overview with English narration and optional Chinese subtitles'"
        @keydown.left.right.stop
        @timeupdate="time = video?.currentTime ?? 0"
        @error="failed = true"
      >
        <track
          kind="subtitles"
          :srclang="showcase ? 'en' : 'zh-Hans'"
          :label="showcase ? 'English' : '简体中文'"
          :default="showcase"
          :src="sitePath(film.subtitles)"
        >
      </video>
      <div class="toolbar">
        <a
          v-if="failed"
          :href="sitePath(film.video)"
          class="underline"
          download
        >Download film</a>
        <nav
          v-else
          class="chapters"
          aria-label="Film chapters"
        >
          <button
            v-for="item in chapters"
            :key="item.start"
            type="button"
            class="chapter pressable"
            :aria-current="chapter === item ? 'step' : undefined"
            @click="seek(item.start)"
          >
            <span class="text-11px font-450 tabular-nums">{{ timestamp(item.start) }}</span>
            {{ item.title }}
          </button>
          <label class="jump">
            <span class="text-[#b3c4db] tabular-nums">{{ timestamp(chapter.start) }}</span>
            {{ chapter.title }}
            <ProjectIcon
              name="chevron-right"
              class="size-14px rotate-90"
            />
            <select
              :value="chapter.start"
              aria-label="Jump to chapter"
              class="opacity-0 size-full cursor-pointer inset-0 absolute"
              @change="seek(Number(($event.target as HTMLSelectElement).value))"
              @keydown.left.right.stop
            >
              <option
                v-for="item in chapters"
                :key="item.start"
                :value="item.start"
              >{{ timestamp(item.start) }} · {{ item.title }}</option>
            </select>
          </label>
        </nav>
        <button
          v-if="!failed"
          type="button"
          class="caption-toggle text-13px font-550 ml-auto px-12px rounded-full bg-white/10 shrink-0 h-36px pressable hover:bg-white/18"
          :aria-pressed="captions"
          :aria-label="showcase ? 'English subtitles' : 'Chinese subtitles'"
          :lang="showcase ? 'en' : 'zh-Hans'"
          @click="toggleCaptions"
        >
          {{ showcase ? 'EN' : '中文' }}
        </button>
        <button
          type="button"
          class="rounded-full bg-white/10 shrink-0 grid size-36px pressable place-items-center hover:bg-white/18"
          autofocus
          aria-label="Close film"
          @click="close"
        >
          <ProjectIcon
            name="close"
            class="size-19px"
          />
        </button>
      </div>
    </div>
  </MediaDialog>
</template>

<style scoped>
.project-film {
  container-type: inline-size;
  width: min(1220px, 94vw, (100dvh - 94px) * 16 / 9);
}
.project-film::backdrop {
  background: rgb(8 15 28 / 80%);
}
.toolbar, .chapters, .jump {
  display: flex;
  align-items: center;
  gap: 10px;
}
.toolbar {
  min-height: 66px;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 550;
}
.chapters {
  flex: 1;
  justify-content: space-between;
  gap: 0;
}
.chapter {
  display: grid;
  gap: 2px;
  padding: 6px 11px;
  border-radius: 10px;
  text-align: left;
  white-space: nowrap;
  color: #dbe2ed;
}
.chapter span { color: #a3aec1; }
.chapter:hover { background: #222c3e; }
.chapter[aria-current] { color: white; background: #243858; }
.chapter[aria-current] span { color: #99c7ff; }
.caption-toggle[aria-pressed="true"] {
  color: #143673;
  background: #dbeafe;
}
.jump { display: none; }
@container (width < 960px) {
  .chapter { display: none; }
  .jump { display: flex; position: relative; min-height: 42px; }
  .jump:focus-within { outline: 2px solid #99c7ff; }
  .toolbar { min-height: 56px; }
}
@container (width < 338px) {
  .toolbar { padding: 5px 9px; gap: 6px; }
  .jump { gap: 4px; font-size: 12px; }
}
</style>
