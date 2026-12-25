<script setup lang="ts">
import { useDocumentVisibility, useIntersectionObserver, useIntervalFn, useMediaQuery } from '@vueuse/core'
import { computed, onMounted, ref, useTemplateRef, watch } from 'vue'
import { saveDataEnabled } from '~/composables/media'
import { useSitePath } from '~/composables/sitePath'
import { libraryUrl, reportFiles, researchGroup, subtitle } from '#shared/project'
import { films } from '#shared/films'

const props = defineProps<{ dialogOpen: boolean }>()
const emit = defineEmits<{ play: [id: string] }>()
const sitePath = useSitePath()
const previews = [
  { id: 'g1', label: 'Robot simulation', light: '[--light:16.666667%]' },
  { id: 'motion00', label: 'Character animation', light: '[--light:50%]' },
  { id: 'cad01', label: 'Industrial design', light: '[--light:83.333333%]' },
]

const fold = useTemplateRef('fold')
const mobile = useMediaQuery('(max-width: 760px)')
const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
const visibility = useDocumentVisibility()
const playing = ref(true)
const visible = ref(false)
const active = computed(() => playing.value && visible.value && visibility.value === 'visible' && !props.dialogOpen)
const toggleLabel = computed(() => playing.value ? 'Pause previews' : 'Play previews')
const focused = ref(1)
const litKey = ref(-1)
const cycle = 5200
let elapsed = 0
let held = false
let touchStart: Touch | null = null

// Each entry represents a white key and whether a black key follows it.
const keys = Array.from({ length: 52 }, (_, i) => i < 51 && [0, 1, 3, 4, 5].includes((i + 5) % 7))

function showScene(index: number) {
  elapsed = 0
  focused.value = (index + previews.length) % previews.length
}

function advance() {
  if (held || touchStart || fold.value?.querySelector(':focus-visible')) return
  elapsed += 100
  if (elapsed >= cycle) showScene(focused.value + 1)
  litKey.value = Math.floor((focused.value + elapsed / cycle) * keys.length / previews.length)
}

const { pause, resume } = useIntervalFn(advance, 100, { immediate: false })

watch(active, (enabled) => {
  if (enabled) resume()
  else {
    pause()
    litKey.value = -1
  }
})

watch([active, focused, mobile], () => {
  fold.value?.querySelectorAll('video').forEach((video, index) => {
    if (active.value && (!mobile.value || focused.value === index)) {
      if (video.paused) video.play().catch(() => {})
    }
    else video.pause()
  })
}, { flush: 'post' })

function resetPlayback() {
  playing.value = !reducedMotion.value && !saveDataEnabled()
}

const { isSupported } = useIntersectionObserver(fold, ([entry]) => {
  visible.value = !!entry?.isIntersecting
  if (!visible.value) releaseHover()
})
onMounted(() => {
  resetPlayback()
  if (!isSupported.value) visible.value = true
})
watch(reducedMotion, resetPlayback)

function onHover(event: PointerEvent, index: number) {
  if (event.pointerType !== 'mouse' || mobile.value) return
  held = true
  showScene(index)
  litKey.value = Math.round((index + 0.5) * keys.length / previews.length)
}

function releaseHover() {
  held = false
  elapsed = 0
  litKey.value = -1
}

function onFocus(event: FocusEvent, index: number) {
  if ((event.currentTarget as HTMLElement).matches(':focus-visible')) showScene(index)
}

function step(direction: number) {
  showScene(focused.value + direction)
  fold.value?.querySelectorAll('button')[focused.value]?.focus({ preventScroll: true })
}

function select(index: number) {
  if (mobile.value && index !== focused.value) showScene(index)
  else emit('play', previews[index]!.id)
}

function startSwipe(event: TouchEvent) {
  touchStart = event.touches.length === 1 ? event.touches.item(0) : null
}

function onSwipe(event: TouchEvent) {
  const end = event.changedTouches.item(0)
  if (!touchStart || !end) return
  const dx = touchStart.clientX - end.clientX
  const dy = touchStart.clientY - end.clientY
  touchStart = null
  if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
    if (event.cancelable) event.preventDefault()
    showScene(focused.value + Math.sign(dx))
  }
}

function selectKey(event: PointerEvent) {
  if (event.type === 'pointermove') {
    if (event.pointerType !== 'mouse') return
    held = true
  }
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  const position = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
  const index = Math.min(previews.length - 1, Math.floor(position * previews.length))
  if (index !== focused.value) showScene(index)
  litKey.value = Math.round(position * (keys.length - 1))
}
</script>

<template>
  <header
    id="top"
    class="text-16px text-heading leading-[1.4] tracking-[-.02em] [--head:83px] relative lt-wide:[--head:64px] media-short:[--head:68px] motion-reduce:[&_*]:transition-none! motion-reduce:[&_*]:animate-none!"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      class="size-0 absolute"
      aria-hidden="true"
    >
      <defs>
        <symbol
          id="arrow"
          viewBox="0 0 24 24"
        >
          <path d="M5 19 19 5M5 5h14v14" />
        </symbol>
        <symbol
          id="pause"
          viewBox="0 0 24 24"
        >
          <path
            stroke-width="3.8"
            d="M8 5v14m8-14v14"
          />
        </symbol>
        <symbol
          id="play"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            d="M6 4v16l13-8z"
          />
        </symbol>
        <symbol
          id="pdf"
          viewBox="0 0 24 24"
        >
          <path d="M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6" />
        </symbol>
      </defs>
    </svg>
    <div class="text-14px tracking-[-.032em] font-550 px-[clamp(28px,4.4vw,96px)] flex h-[var(--head)] w-full items-center top-0 justify-between absolute z-3 lt-wide:(text-12px px-5.2vw)">
      <a
        class="brand text-16px tracking-[-.045em] font-670 hero-link gap-10px lt-tiny:text-12px lt-wide:(text-13px gap-5px)"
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
        class="flex gap-[clamp(18px,2.1vw,46px)] items-center"
        aria-label="Resources"
      >
        <a
          href="#bibtex"
          class="hero-link lt-wide:hidden"
        >BibTeX</a>
        <a
          href="#videos"
          class="hero-link lt-wide:hidden"
        >
          Demos <sup class="text-11px font-400 font-mono [line-height:normal] self-start static">{{ films.length }}</sup>
        </a>
        <a
          class="hero-link"
          :href="libraryUrl"
          target="_blank"
          rel="noopener"
        >
          Asset Library <svg class="hero-icon size-12px"><use href="#arrow" /></svg>
        </a>
      </nav>
    </div>
    <div
      id="teaser"
      class="pb-32px pt-[calc(var(--head)+1.8vh)] text-center flex flex-col [--hero-width:min(89vw,144vh,1520px)] [transition:background_.6s] items-center overflow-hidden bg-spotlight lt-wide:(pb-8px pt-[calc(var(--head)+4svh)] [--hero-width:94vw]) media-laptop:(pb-19px pt-[calc(var(--head)+1vh)]) media-short:(pb-12px pt-[calc(var(--head)+1vh)]) media-compact:pt-[calc(var(--head)+1.5svh)]!"
      :class="previews[focused]!.light"
    >
      <div class="gallery-intro">
        <h1 class="text-[clamp(75px,min(7.9vw,12.5vh),134px)] leading-[1.08] tracking-[-.083em] font-720 pr-.07em animate-rise lt-wide:text-13.5vw media-short:text-[min(7.1vw,11.85vh)]">
          The<span
            class="text-transparent animate-shine bg-clip-text title-gradient"
            :class="{ 'animate-paused': !active }"
          >Omni</span>USD
        </h1>
        <p
          class="text-[clamp(19px,min(2.15vw,3.6vh),34px)] leading-[1.25] tracking-[-.045em] font-455 mx-auto mb-[min(2.7vh,25px)] mt-11px animate-rise animate-duration-800 animate-delay-100 lt-wide:(text-[clamp(17px,4.8vw,26px)] leading-[1.32] mb-19px mt-12px w-83% text-balance) media-short:(text-[min(2.45vw,3.35vh)] mb-1.8vh mt-6px) media-laptop:(mb-2vh mt-9px)"
        >
          {{ subtitle }}
        </p>
        <a
          :href="sitePath(reportFiles.original)"
          target="_blank"
          rel="noopener"
          class="paper group text-14px text-white tracking-[-.02em] font-520 px-20px py-13px rounded-30px bg-heading inline-flex gap-9px [transition:transform_.25s,background_.25s] items-center justify-center animate-rise animate-duration-900 animate-delay-170 lt-wide:(text-13px px-16px py-10px) media-short:(text-13px px-17px py-10px) hover:(bg-accent [transform:translateY(-2px)])"
        >
          <svg class="hero-icon size-17px"><use href="#pdf" /></svg>Technical Report<svg class="ml-6px hero-arrow size-14px [transition:transform_.3s]"><use href="#arrow" /></svg>
        </a>
      </div>
      <div
        id="piano"
        ref="fold"
        class="fold mx-auto mb-[min(5.4vh,55px)] mt-[min(5.6vh,66px)] flex gap-1.1% h-[calc(var(--hero-width)*.30)] w-[var(--hero-width)] [perspective:calc(var(--hero-width)*1.45)] [touch-action:pan-y_pinch-zoom] [transform-style:preserve-3d] items-stretch animate-unfold lt-wide:(mx-0 mb-4.5svh mt-4.8svh gap-2vw h-[min(46svh,86vw)]) media-laptop:my-5vh media-short:my-4.5vh lt-article:(pb-9px gap-9px [scroll-snap-type:x_mandatory] [scrollbar-width:thin] overflow-x-auto) media-compact:(my-4svh! h-40svh!)"
        role="group"
        aria-label="One piano, three applications"
        @pointerleave="releaseHover"
        @keydown.left.prevent="step(-1)"
        @keydown.right.prevent="step(1)"
        @touchstart.passive="startSwipe"
        @touchend="onSwipe"
        @touchcancel="touchStart = null"
      >
        <button
          v-for="(scene, index) in previews"
          :key="scene.id"
          class="group plate"
          :class="index === focused ? 'chosen' : ['preview-side', index < focused ? '[--tilt:16deg]' : '[--tilt:-16deg]']"
          :data-open="scene.id"
          :aria-label="(mobile && index !== focused ? 'Focus on ' : 'Watch ') + scene.label"
          aria-haspopup="dialog"
          @pointerenter="onHover($event, index)"
          @focus="onFocus($event, index)"
          @click="select(index)"
        >
          <video
            class="bg-[#16232e] size-full pointer-events-none inset-0 absolute object-cover video-transition -z-2"
            :class="index === focused ? '[transform:scale(1)]' : '[transform:scale(1.025)]'"
            muted
            loop
            playsinline
            preload="none"
            aria-hidden="true"
            :poster="sitePath(`assets/demos/${scene.id}-hero.webp`)"
            :src="sitePath(`assets/demos/${scene.id}-hero.mp4`)"
          />
          <span
            class="[background:linear-gradient(transparent_56%,#080f1c1c_67%,#030911ad_100%)] inset-0 absolute -z-1"
            :class="{ 'lt-wide:[background:linear-gradient(transparent_10%,#111625ab_80%)]': index !== focused }"
          />
          <span
            class="text-[clamp(16px,min(1.55vw,2.4vh),26px)] text-white tracking-[-.048em] font-560 p-6% flex gap-10px items-center inset-x-0 bottom-0 justify-between absolute"
            :class="{ 'lt-wide:p-0 lt-wide:bottom-18px lt-wide:justify-center lt-wide:text-13px lt-wide:opacity-95': index !== focused }"
          >
            <span :class="{ 'lt-wide:[writing-mode:vertical-rl] lt-wide:rotate-180': index !== focused }">{{ scene.label }}</span>
            <span
              class="border border-[#ffffffaa] rounded-full grid size-1.85em [transition:.35s] place-items-center group-hover:(text-heading bg-white)"
              :class="index === focused ? 'text-heading bg-white' : 'lt-wide:hidden'"
            >
              <svg
                class="hero-icon size-.8em"
                aria-hidden="true"
              ><use href="#play" /></svg>
            </span>
          </span>
        </button>
      </div>
      <div class="under flex gap-28px items-center justify-center animate-rise animate-delay-550 lt-tiny:gap-10px lt-wide:gap-14px">
        <button
          id="play-all"
          class="text-14px ml-52px border border-[#17223826] rounded-full grid size-31px cursor-pointer [transition:background_.3s] place-items-center lt-wide:(ml-0 size-29px) hover:bg-[#1819260c]"
          :aria-label="toggleLabel"
          :title="toggleLabel"
          @click="playing = !playing"
        >
          <svg
            class="hero-icon size-1em"
            aria-hidden="true"
          ><use :href="playing ? '#pause' : '#play'" /></svg>
        </button>
        <div
          class="piano flex gap-1px h-31px w-[clamp(280px,27vw,440px)] cursor-ew-resize items-start relative lt-wide:(h-24px w-54vw)"
          aria-hidden="true"
          @pointermove="selectKey"
          @pointerdown="selectKey"
          @pointerleave="releaseHover"
        >
          <i
            v-for="(black, index) in keys"
            :key="index"
            class="piano-key"
            :class="{ black, lit: index === litKey }"
          />
        </div>
        <a
          class="all group text-13px tracking-[-.02em] font-550 hero-link gap-.5em lt-wide:text-12px"
          href="#videos"
        >
          All demos <svg
            class="hero-arrow size-1em"
            aria-hidden="true"
          ><use href="#arrow" /></svg>
        </a>
      </div>
      <p class="legend text-15px text-[#4e586c] mx-auto mt-18px animate-rise animate-delay-660 lt-wide:(text-13px mt-12px) media-short:(text-13px mt-1.3vh) media-laptop:mt-1.3vh">
        One piano, three applications.<span class="sr-only"> The same 88 keys respond to a robot’s touch, follow a character’s fingers, and separate from the frame to reveal their pivots.</span>
      </p>
    </div>
  </header>
</template>
