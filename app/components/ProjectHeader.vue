<script setup lang="ts">
import { noop, useCycleList, useElementVisibility, useMediaQuery, useMounted } from '@vueuse/core'
import { computed, type Directive, shallowRef, useTemplateRef, watch, watchEffect } from 'vue'
import { PreviewPiano, ProjectAuthors, ProjectIcon } from '#components'
import { useMediaPreferences } from '~/composables/media'
import { useSitePath } from '~/composables/sitePath'
import { type FeatureKind, featuredFilms, type Film, films, previews } from '#shared/films'
import { libraryUrl, pluginUrl, reportFiles, repositoryUrl, researchGroup, subtitle } from '#shared/project'

const props = defineProps<{ dialogOpen: boolean }>()
const emit = defineEmits<{ play: [film: Film], feature: [kind: FeatureKind] }>()

const sitePath = useSitePath()
const fold = useTemplateRef('fold')
const cards = useTemplateRef('cards')
const mounted = useMounted()
const narrow = useMediaQuery('(max-width: 760px)')
const mobile = computed(() => mounted.value && narrow.value)
const { pageVisible, autoplay } = useMediaPreferences()
const { isVisible, isSupported } = useElementVisibility(fold, { controls: true })
const playing = shallowRef(true)
const active = computed(() => mounted.value && playing.value && pageVisible.value
  && !props.dialogOpen && (isVisible.value || !isSupported.value))
const toggleLabel = computed(() => playing.value ? 'Pause previews' : 'Play previews')

const { index: focused, go, next } = useCycleList(shallowRef(previews), { initialValue: previews[1] })
const scenes = computed(() => previews.map((film, index) => ({
  film,
  source: sitePath(`assets/demos/${film.id}-hero`),
  playable: !mobile.value || index === focused.value,
  position: index === focused.value ? 'chosen' : ['preview-side', index < focused.value ? '[--tilt:16deg]' : '[--tilt:-16deg]'],
})))
const lightOffset = computed(() => (focused.value + 0.5) / previews.length * 100 - 50)
const hovered = shallowRef(false)
const keyboardFocus = shallowRef(false)
const touchStart = shallowRef<Touch | null>(null)

watchEffect(() => {
  if (mounted.value) playing.value = autoplay.value
})

watch(isVisible, (visible) => {
  if (!visible) hovered.value = false
})

const vPlayback: Directive<HTMLVideoElement, boolean> = (video, { value, oldValue }) => {
  if (value === oldValue) return
  if (value) video.play().catch(noop)
  else if (!video.paused) video.pause()
}

function onHover(event: PointerEvent, index: number) {
  if (event.pointerType !== 'mouse' || mobile.value) return
  hovered.value = true
  go(index)
}

function onFocus(event: FocusEvent, index: number) {
  keyboardFocus.value = (event.currentTarget as HTMLElement).matches(':focus-visible')
  if (keyboardFocus.value) go(index)
}

function step(direction: number) {
  next(direction)
  cards.value?.[focused.value]?.focus({ preventScroll: true })
}

function startSwipe(event: TouchEvent) {
  touchStart.value = event.touches.length === 1 ? event.touches.item(0) : null
}

function onSwipe(event: TouchEvent) {
  const start = touchStart.value
  const end = event.changedTouches.item(0)
  touchStart.value = null
  if (!start || !end) return
  const dx = start.clientX - end.clientX
  const dy = start.clientY - end.clientY
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    if (event.cancelable) event.preventDefault()
    next(Math.sign(dx))
  }
}
</script>

<template>
  <header
    id="top"
    class="text-16px text-heading leading-[1.4] tracking-[-.02em] [--head:83px] relative lt-wide:[--head:64px] media-short:[--head:68px]"
  >
    <div class="text-14px tracking-[-.018em] font-540 px-[clamp(28px,4.4vw,96px)] flex h-[var(--head)] w-full items-center top-0 justify-between absolute z-3 lt-wide:(text-12px px-4.5vw) lt-tiny:px-3.5vw">
      <a
        class="brand text-16px hero-link tracking-[-.035em] font-650 gap-10px lt-tiny:text-12px lt-wide:(text-13px gap-5px)"
        :href="libraryUrl"
        :aria-label="`${researchGroup} · Asset Library`"
      >
        <span class="h-30px w-26px block relative overflow-hidden lt-wide:(scale-81 -ml-2px)">
          <img
            class="max-w-none w-46px absolute mix-blend-multiply -left-10.1px -top-6.4px"
            alt=""
            :src="sitePath('assets/logo.webp')"
          >
        </span>{{ researchGroup }}
      </a>
      <nav
        class="flex gap-[clamp(20px,2vw,36px)] items-center"
        aria-label="Resources"
      >
        <a
          href="#showcase"
          class="hero-link lt-wide:hidden"
        >Videos</a>
        <a
          href="#bibtex"
          class="hero-link lt-wide:hidden"
        >BibTeX</a>
        <a
          href="#videos"
          class="hero-link lt-wide:hidden"
        >
          Demos <span class="text-11px text-muted leading-18px tracking-normal font-550 px-5px rounded-full bg-surface tabular-nums">{{ films.length }}</span>
        </a>
        <a
          class="group soft-action lt-tiny:(px-9px gap-3px) lt-wide:(px-12px min-h-34px)"
          :href="libraryUrl"
          target="_blank"
          rel="noopener"
        >
          Asset Library
          <ProjectIcon
            name="arrow-up-right"
            class="external-arrow"
          />
        </a>
      </nav>
    </div>
    <div
      id="teaser"
      class="pb-32px pt-[calc(var(--head)+1.8vh)] text-center flex flex-col [--hero-width:min(89vw,clamp(680px,144vh,1520px))] items-center relative overflow-hidden isolate bg-spotlight lt-wide:(pb-8px pt-[calc(var(--head)+1.2svh)] [--hero-width:94vw]) media-laptop:(pb-19px pt-[calc(var(--head)+1vh)]) media-short:(pb-12px pt-[calc(var(--head)+1vh)]) media-compact:pt-[calc(var(--head)+1.5svh)]!"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none [background:radial-gradient(ellipse_48%_35%_at_50%_65%,#dce7fc,transparent)] [transition:transform_.75s_cubic-bezier(.2,.8,.2,1)] inset-0 absolute -z-1"
        :style="{ transform: `translateX(${lightOffset}%)` }"
      />
      <div class="gallery-intro w-[min(1080px,92vw)]">
        <h1 class="text-[clamp(68px,min(6.8vw,10vh),105px)] leading-[1.08] tracking-[-.073em] font-720 pr-.07em animate-rise lt-wide:text-13.5vw media-short:text-[min(7.1vw,10.6vh)]">
          The<span
            class="text-transparent animate-shine bg-clip-text title-gradient"
            :class="{ 'animate-paused': !active }"
          >Omni</span>USD
        </h1>
        <p
          class="text-[clamp(19px,min(2.05vw,3.2vh),29px)] leading-[1.25] tracking-[-.037em] font-450 mx-auto mb-[min(2.7vh,25px)] mt-11px animate-rise animate-delay-75 lt-wide:(text-[clamp(17px,4.8vw,26px)] leading-[1.32] mb-19px mt-12px w-83% text-balance) media-short:(text-[max(17px,min(2.45vw,3.35vh))] mb-[max(12px,1.8vh)] mt-6px) media-laptop:(mb-2vh mt-9px)"
        >
          {{ subtitle }}
        </p>
        <ProjectAuthors />
        <nav
          aria-label="Project links"
          class="project-links"
        >
          <a
            :href="repositoryUrl"
            class="repo-link group"
            target="_blank"
            rel="noopener"
            aria-label="TheOmniUSD on GitHub"
          >
            <ProjectIcon
              name="code"
              class="size-18px"
            />
            TheOmniUSD
            <ProjectIcon
              name="arrow-up-right"
              class="external-arrow"
            />
          </a>
          <a
            :href="pluginUrl"
            class="repo-link group"
            target="_blank"
            rel="noopener"
            aria-label="Agent Plugin on GitHub"
          >
            <ProjectIcon
              name="plug"
              class="size-18px"
            />
            Agent Plugin
            <ProjectIcon
              name="arrow-up-right"
              class="external-arrow"
            />
          </a>
          <a
            :href="sitePath(reportFiles.original)"
            target="_blank"
            rel="noopener"
            class="paper group primary-action media-short:min-h-42px lt-article:(text-13px! px-14px! gap-6px!) lt-tiny:px-11px!"
          >
            <ProjectIcon
              class="size-17px"
              name="document"
            />
            <span><span class="lt-article:sr-only">Technical </span>Report</span>
            <ProjectIcon
              class="ml-3px external-arrow lt-article:ml-0 lt-tiny:hidden"
              name="arrow-up-right"
            />
          </a>
          <a
            v-for="item in featuredFilms"
            :id="item.id"
            :key="item.kind"
            class="watch-film group primary-action"
            :class="item.kind"
            :href="sitePath(item.film.video)"
            :aria-label="`Watch ${item.title}, ${item.film.duration}`"
            aria-haspopup="dialog"
            @click.exact.prevent="emit('feature', item.kind)"
          >
            <ProjectIcon
              name="play"
              class="film-play size-16px transition-transform motion-safe:group-hover:scale-110"
            />
            {{ item.title }}
            <span class="duration">{{ item.film.duration }}</span>
          </a>
        </nav>
      </div>
      <div
        id="piano"
        ref="fold"
        class="fold mx-auto mb-[min(4.6vh,48px)] mt-[min(4.8vh,58px)] flex gap-.8% h-[calc(var(--hero-width)*.314)] w-[var(--hero-width)] [perspective:calc(var(--hero-width)*1.45)] [touch-action:pan-y_pinch-zoom] [transform-style:preserve-3d] items-stretch animate-unfold lt-wide:(mx-0 mb-4.5svh mt-4.8svh gap-2vw h-[min(46svh,86vw)]) media-laptop:my-4vh media-short:my-3.6vh lt-article:gap-9px media-compact:(my-3svh! h-[max(170px,38svh)]!)"
        role="group"
        aria-label="One piano, three applications"
        @pointerleave="hovered = false"
        @focusout="keyboardFocus = false"
        @keydown.left.prevent="step(-1)"
        @keydown.right.prevent="step(1)"
        @touchstart.passive="startSwipe"
        @touchend="onSwipe"
        @touchcancel="touchStart = null"
      >
        <button
          v-for="({ film, source, playable, position }, index) in scenes"
          ref="cards"
          :key="film.id"
          class="group plate"
          :class="position"
          :data-open="film.id"
          :aria-label="(playable ? 'Watch ' : 'Focus on ') + film.preview"
          :aria-haspopup="playable ? 'dialog' : undefined"
          @pointerenter="onHover($event, index)"
          @focus="onFocus($event, index)"
          @click="playable ? emit('play', film) : go(index)"
        >
          <video
            v-playback="active && playable"
            class="bg-[#16232e] size-full pointer-events-none [transform:scale(1)] inset-0 absolute object-cover video-transition group-[.preview-side]:[transform:scale(1.025)] -z-2"
            muted
            loop
            playsinline
            preload="none"
            aria-hidden="true"
            :poster="`${source}.webp`"
            :src="`${source}.mp4`"
          />
          <span class="[background:linear-gradient(transparent_52%,#070d1b29_68%,#030916bd_100%)] inset-0 absolute -z-1 lt-wide:group-[.preview-side]:[background:linear-gradient(#11162524,#111625b8_75%)]" />
          <span
            class="text-13px text-white font-550 opacity-0 whitespace-nowrap rotate-180 transition-opacity duration-100 [writing-mode:vertical-rl] bottom-18px left-1/2 absolute group-[.preview-side]:(opacity-100 duration-250 delay-150) wide:hidden -translate-x-1/2"
            aria-hidden="true"
          >{{ film.preview }}</span>
          <span class="preview-label">
            <span>{{ film.preview }}</span>
            <span class="preview-play">
              <ProjectIcon
                name="play"
                class="size-.9em"
              />
            </span>
          </span>
        </button>
      </div>
      <div class="under gap-24px grid grid-cols-[1fr_auto_1fr] items-center animate-rise animate-delay-300 lt-wide:(flex gap-14px) lt-tiny:gap-10px">
        <button
          id="play-all"
          class="rounded-full bg-[#e6ebf4] grid size-38px pressable justify-self-end place-items-center relative hover:bg-[#d6dfef] after:(content-empty absolute -inset-3px)"
          :aria-label="toggleLabel"
          :title="toggleLabel"
          @click="playing = !playing"
        >
          <ProjectIcon
            :key="toggleLabel"
            class="size-17px animate-fade-in animate-duration-180"
            :name="playing ? 'pause' : 'play'"
          />
        </button>
        <PreviewPiano
          v-model:index="focused"
          :count="previews.length"
          :active="active && !keyboardFocus && !touchStart"
          :hovered
        />
        <a
          class="all group text-14px hero-link text-link font-550 lt-wide:text-13px"
          href="#videos"
        >
          All demos
          <ProjectIcon
            name="arrow-down"
            class="size-15px transition-transform duration-250 motion-safe:group-hover:translate-y-2px"
          />
        </a>
      </div>
      <p class="legend text-15px text-muted mx-auto mt-14px animate-rise animate-delay-400 lt-wide:(text-14px mt-10px) media-short:(text-13px mt-1vh) media-laptop:mt-1vh">
        One piano, three applications.<span class="sr-only"> The same 88 keys respond to a robot’s touch, follow a character’s fingers, and separate from the frame to reveal their pivots.</span>
      </p>
    </div>
  </header>
</template>

<style scoped>
.project-links {
  margin: 22px auto 0;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px;
}
.repo-link {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  color: #15223c;
  background: white;
  border: 1px solid #ced9e8;
  border-radius: 32px;
  min-height: 46px;
  padding: 0 18px;
  font-weight: 560;
  font-size: 14px;
  box-shadow: 0 2px 4px #1b34560b;
  transition: color .16s, border-color .16s;
}
.repo-link:hover { border-color: #7ba9ed; color: #145ac2; }
.project-links .watch-film {
  gap: 7px;
  padding-inline: 18px;
  font-weight: 570;
  white-space: nowrap;
}
.watch-film .duration { font-size: .86em; font-weight: 480; font-variant-numeric: tabular-nums; opacity: .88; }
.watch-film.showcase {
  color: #144bb7;
  background: #e3edff;
  border: 1px solid #b5cef9;
}
.watch-film.showcase:hover { color: #0c3996; background: #d2e3ff; }
.watch-film.research {
  background: linear-gradient(115deg, #2549c9, #1d65da);
  box-shadow: 0 2px 5px #164abc29;
}
.watch-film.research:hover { box-shadow: 0 5px 15px #164abc42; }
@media (min-width: 961px) and (max-width: 1130px) {
  .project-links { gap: 8px; }
  .project-links a, .project-links .watch-film { padding-inline: 12px; font-size: 13px; gap: 6px; }
}
@media (max-width: 960px) {
  .project-links {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 9px;
    max-width: 550px;
    margin-top: 18px;
  }
  .project-links a {
    grid-column: span 2;
    min-height: 44px;
    padding-inline: 4px !important;
    font-size: 13px;
    gap: 5px;
    white-space: nowrap;
  }
  .project-links .watch-film { grid-column: span 3; gap: 6px; }
  .project-links a .external-arrow { display: none; }
  .project-links .paper span span { display: none; }
}
@media (max-width: 480px) {
  .project-links { gap: 7px; }
  .project-links a { font-size: 12px; gap: 4px; }
  .project-links a :deep(svg) { width: 15px; height: 15px; }
  .project-links .watch-film { gap: 5px; font-size: 13px; }
}
@media (max-width: 385px) {
  .project-links a { font-size: 11.5px; }
  .project-links .watch-film { gap: 4px; font-size: 12px; }
  .project-links .repo-link :deep(svg) { display: none; }
}
@media (max-width: 346px) {
  .project-links .watch-film { font-size: 11.5px; gap: 3px; }
  .project-links a :deep(.film-play) { width: 12px; height: 12px; }
}
</style>
