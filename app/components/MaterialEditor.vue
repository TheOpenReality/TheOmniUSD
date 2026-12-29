<script setup lang="ts">
import { refAutoReset, useIntersectionObserver } from '@vueuse/core'
import { computed, nextTick, onUnmounted, ref, useTemplateRef } from 'vue'
import { ProjectIcon } from '#components'
import { useMediaPreferences, useVideoPlayer } from '~/composables/media'
import { useSitePath } from '~/composables/sitePath'

const plugin = 'https://github.com/The-Open-Reality-Research/omniusd-plugins'
const finishes = [
  {
    id: 'original', title: 'Original', paint: '#237981', accent: '#eee9db',
    prompt: 'Find a side-hinged microwave with two dials, an ivory shell and a teal door. Show me the original model.',
  },
  {
    id: 'black', title: 'Matte black', paint: '#303238', accent: '#c5c8cb',
    prompt: 'Give the dual-dial microwave a matte black shell and door. Use silver for the panel, handle and dial faces.',
  },
  {
    id: 'burgundy', title: 'Burgundy', paint: '#8e213b', accent: '#d3a66c',
    prompt: 'Give the dual-dial microwave a burgundy shell and door, an ivory panel and brass accents on the handle and dials.',
  },
  {
    id: 'forest', title: 'Forest green', paint: '#1a5748', accent: '#f2e5c9',
    prompt: 'Make the dual-dial microwave forest green. Use ivory for the control panel, handle and dial faces.',
  },
] as const
type Finish = typeof finishes[number]
const sitePath = useSitePath()
const asset = (id: string, ext = 'webp') => sitePath(`materials/finishes/${id}.${ext}`)
const selected = ref<Finish>(finishes[2])
const panel = useTemplateRef('panel')
const video = useTemplateRef('video')
const promptText = useTemplateRef('promptText')
const slider = useTemplateRef('slider')
const { autoplay } = useMediaPreferences()
const { play, pause, playing } = useVideoPlayer(video)
const withVideo = ref(false)
const failed = ref(false)
const comparing = ref(false)
const split = ref(50)
const copyLabel = refAutoReset('Copy', 2000)
const count = ref(Infinity)
const typing = computed(() => count.value < selected.value.prompt.length)
let interacted = false
let animation = 0

function stopIntro() {
  interacted = true
  cancelAnimationFrame(animation)
  count.value = Infinity
}

function stopMotion() {
  pause()
  withVideo.value = false
}

async function playMotion() {
  withVideo.value = true
  failed.value = false
  await nextTick()
  play()
}

function toggleMotion() {
  stopIntro()
  if (playing.value) pause()
  else playMotion()
}

function selectFinish(finish: Finish) {
  stopIntro()
  if (finish.id === selected.value.id) return
  stopMotion()
  selected.value = finish
  copyLabel.value = 'Copy'
  failed.value = false
  if (finish.id === 'original') comparing.value = false
  if (!comparing.value && autoplay.value) playMotion()
}

async function toggleCompare() {
  stopIntro()
  stopMotion()
  split.value = 50
  comparing.value = !comparing.value
  if (comparing.value) {
    await nextTick()
    slider.value?.focus({ preventScroll: true })
  }
}

// Type the example once when the section is first visible. A user action always takes priority.
useIntersectionObserver(panel, ([entry]) => {
  if (!entry?.isIntersecting || entry.intersectionRatio < 0.4) {
    pause()
    if (typing.value) stopIntro()
    return
  }
  if (interacted || !autoplay.value) return
  interacted = true
  const start = performance.now()
  function tick(time: number) {
    count.value = Math.max(0, Math.floor((time - start) / 13))
    if (!autoplay.value) stopIntro()
    else if (typing.value) animation = requestAnimationFrame(tick)
    else playMotion()
  }
  animation = requestAnimationFrame(tick)
}, { threshold: [0, 0.4] })
onUnmounted(() => cancelAnimationFrame(animation))

async function copyPrompt() {
  stopIntro()
  const prompt = selected.value.prompt
  await nextTick()
  try {
    await navigator.clipboard.writeText(prompt)
    if (selected.value.prompt === prompt) copyLabel.value = 'Copied'
  }
  catch {
    const selection = window.getSelection()
    if (!selection || !promptText.value) return
    selection.selectAllChildren(promptText.value)
    copyLabel.value = 'Selected'
    try {
      if (document.execCommand('copy')) {
        selection.removeAllRanges()
        copyLabel.value = 'Copied'
      }
    }
    catch { /* Leave the prompt selected for manual copying. */ }
  }
}
</script>

<template>
  <section
    id="material-editor"
    class="report-section"
  >
    <h2 class="section-title">
      Edit assets with natural language
    </h2>
    <p class="body-copy prose">
      In Codex or Claude Code, ask TheOmniUSD to change the color, metallic finish or roughness of
      individual parts. The plugin saves your edits locally in a separate OpenUSD layer.
    </p>

    <div
      ref="panel"
      class="edit-pair"
    >
      <figure class="min-w-0">
        <div
          class="studio media-corner"
          :class="{ comparing }"
        >
          <img
            v-for="item in finishes"
            :key="item.id"
            :src="asset(item.id)"
            :alt="`Dual-dial microwave, ${item.title} finish`"
            :aria-hidden="item.id !== selected.id"
            :class="{ shown: item.id === selected.id }"
            loading="lazy"
            decoding="async"
            width="1200"
            height="840"
          >
          <video
            v-if="withVideo"
            ref="video"
            :key="selected.id"
            :src="asset(selected.id, 'mp4')"
            :poster="asset(selected.id)"
            muted
            playsinline
            preload="none"
            aria-hidden="true"
            @ended="stopMotion"
            @error="stopMotion(); failed = true"
          />
          <template v-if="comparing">
            <img
              class="before"
              :src="asset('original')"
              alt="Original microwave"
              :style="{ clipPath: `inset(0 ${100 - split}% 0 0)` }"
            >
            <div
              class="split"
              :style="{ left: `${split}%` }"
            >
              <span><ProjectIcon name="chevron-left" /><ProjectIcon name="chevron-right" /></span>
            </div>
            <span class="side left">Original</span>
            <span class="side right">{{ selected.title }}</span>
            <input
              ref="slider"
              v-model.number="split"
              type="range"
              min="0"
              max="100"
              aria-label="Compare original and edited finishes"
              :aria-valuetext="`${split}% original`"
              @keydown.esc="toggleCompare"
            >
          </template>
          <button
            v-if="!comparing"
            class="canvas-button motion"
            type="button"
            :aria-label="playing ? 'Pause microwave motion' : 'Play microwave motion'"
            @click="toggleMotion"
          >
            <ProjectIcon :name="playing ? 'pause' : 'play'" />
            {{ failed ? 'Retry' : playing ? 'Pause' : 'Play motion' }}
          </button>
          <button
            v-if="selected.id !== 'original'"
            class="canvas-button compare"
            type="button"
            :aria-pressed="comparing"
            @click="toggleCompare"
          >
            <ProjectIcon
              v-if="comparing"
              name="close"
            />
            <svg
              v-else
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              aria-hidden="true"
            >
              <rect
                x="2"
                y="4"
                width="16"
                height="12"
                rx="2"
              /><path d="M10 1v18" />
            </svg>
            {{ comparing ? 'Done' : 'Compare' }}
          </button>
        </div>
        <figcaption class="caption text-center">
          {{ comparing ? 'Drag the divider to compare finishes.' : 'Four finishes. The door still opens 100°.' }}
        </figcaption>
      </figure>

      <div class="finish-tools">
        <h3
          id="choose-finish"
          class="subheading"
        >
          Choose a finish
        </h3>
        <div
          class="swatches"
          role="group"
          aria-labelledby="choose-finish"
        >
          <button
            v-for="item in finishes"
            :key="item.id"
            type="button"
            :aria-pressed="selected.id === item.id"
            @click="selectFinish(item)"
          >
            <i :style="{ '--paint': item.paint, '--accent-color': item.accent }" />
            {{ item.title }}
          </button>
        </div>

        <div class="prompt">
          <div class="prompt-head">
            <span>Example prompt</span>
            <button
              type="button"
              aria-label="Copy example prompt"
              @click="copyPrompt"
            >
              <svg
                v-if="copyLabel === 'Copy'"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                aria-hidden="true"
              >
                <rect
                  x="7"
                  y="7"
                  width="10"
                  height="10"
                  rx="2"
                /><path d="M4.5 13H4a1.5 1.5 0 0 1-1.5-1.5v-7A2 2 0 0 1 4.5 2.5h7A1.5 1.5 0 0 1 13 4v.5" />
              </svg>
              <span aria-live="polite">{{ copyLabel }}</span>
            </button>
          </div>
          <p
            ref="promptText"
            @pointerdown="stopIntro"
          >
            <span>{{ selected.prompt.slice(0, count) }}</span><span
              v-if="typing"
              class="untyped"
            >{{ selected.prompt.slice(count) }}</span>
          </p>
        </div>

        <div class="actions">
          <a
            class="group primary-action"
            :href="`${plugin}/blob/main/get-started.md`"
            target="_blank"
            rel="noopener"
          >
            Get the plugin <ProjectIcon
              name="arrow-up-right"
              class="external-arrow"
            />
          </a>
          <a
            class="group site-link"
            :href="plugin"
            target="_blank"
            rel="noopener"
          >
            View on GitHub <ProjectIcon
              name="arrow-up-right"
              class="external-arrow"
            />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.edit-pair {
  display: grid; align-items: center; grid-template-columns: 1.38fr 1fr;
  gap: clamp(28px, 4vw, 58px); margin: 32px auto 0;
}
.studio {
  position: relative; isolation: isolate; overflow: hidden; aspect-ratio: 10/7;
  background: #e3e6eb;
}
.studio img, .studio video {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  pointer-events: none; user-select: none;
}
.studio img { opacity: 0; transition: opacity .36s ease; }
.studio .shown, .studio .before { opacity: 1; }
.studio video, .studio .before { z-index: 1; }
.studio.comparing img { transition: none; }
.canvas-button, .side {
  position: absolute; border-radius: 30px; padding: 0 14px; z-index: 4;
  display: flex; align-items: center; justify-content: center;
  font-weight: 550; line-height: 1.2; gap: 6px; font-size: 13px;
  background: #ffffffed; color: #181f2c; backdrop-filter: blur(10px);
  box-shadow: 0 1px 6px #10182718;
}
.canvas-button { bottom: 15px; min-height: 36px; cursor: pointer; transition: background .25s, color .25s; }
.canvas-button svg { width: 15px; height: 15px; }
.canvas-button:hover, .canvas-button[aria-pressed="true"] { background: #151a24; color: #fff; }
.side { top: 15px; min-height: 27px; pointer-events: none; font-size: 12px; }
.motion, .left { left: 15px; }
.compare, .right { right: 15px; }
.split {
  position: absolute; top: 0; bottom: 0; z-index: 2; width: 2px;
  transform: translateX(-50%); background: white; pointer-events: none;
  box-shadow: 0 0 6px #10182735;
}
.split span {
  display: flex; align-items: center; justify-content: center;
  position: absolute; width: 42px; height: 42px; top: 50%; left: 50%;
  transform: translate(-50%, -50%); border-radius: 50%; background: white;
  box-shadow: 0 2px 12px #10182738;
}
.split svg { width: 18px; }
.studio input {
  position: absolute; z-index: 3; left: -10px; top: 0;
  width: calc(100% + 20px); height: 100%; opacity: 0; cursor: ew-resize;
  appearance: none; margin: 0; touch-action: pan-y;
}
.studio input::-webkit-slider-thumb { appearance: none; width: 20px; height: 100%; }
.studio input::-moz-range-thumb { width: 20px; height: 100%; }
.studio:has(input:focus-visible) .split span { outline: 3px solid #2456dc; }
.finish-tools { padding-bottom: 28px; min-width: 0; }
.swatches { display: grid; grid-template-columns: repeat(4,1fr); gap: 4px; margin: 19px -6px 23px; }
.swatches button {
  cursor: pointer; display: grid; justify-items: center; align-content: start;
  gap: 10px; font-size: 13px; font-weight: 480; line-height: 1.35;
  border-radius: 8px; color: #515966; padding: 6px 0 0;
}
.swatches button[aria-pressed="true"] { font-weight: 640; color: #141a25; }
.swatches i {
  width: 45px; aspect-ratio: 1; border-radius: 50%; display: block;
  background: linear-gradient(145deg, #ffffff42, transparent 48%, #0002),
    linear-gradient(140deg, var(--paint) 65%, var(--accent-color) 66%);
  box-shadow: inset 0 0 0 1px #0001, 0 2px 4px #151a251a;
  transition: transform .2s ease, outline-color .2s; outline: 2px solid transparent; outline-offset: 3px;
}
.swatches button[aria-pressed="true"] i { outline-color: var(--paint); }
.swatches button:not([aria-pressed="true"]):hover i { transform: translateY(-3px); }
.prompt { background: #f3f5f8; padding: 10px 19px 18px; border-radius: 14px; }
.prompt-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 35px; font-size: 13px; color: #5d6676; font-weight: 550; }
.prompt-head button { display: inline-flex; align-items: center; gap: 5px; cursor: pointer; min-height: 36px; color: #145ac2; padding-left: 8px; }
.prompt-head button:hover { color: #0b3881; }
.prompt-head svg { width: 16px; height: 16px; }
.prompt p { font-size: 16px; line-height: 1.54; color: #1e2430; min-height: 4.62em; margin-top: 4px; text-wrap: pretty; }
.untyped { color: transparent; box-shadow: -2px 0 #2456dc; }
.actions { display: flex; gap: 22px; align-items: center; flex-wrap: wrap; margin-top: 24px; }
.actions a { font-size: 14px; font-weight: 550; }
@media(max-width:900px) {
  .edit-pair { gap: 24px; grid-template-columns: 1.14fr 1fr; }
  .swatches button { font-size: 12px; }
  .swatches i { width: 38px; }
  .prompt p { font-size: 15px; }
  .actions { gap: 14px; }
  .actions a { font-size: 13px; }
}
@media(max-width:760px) {
  .edit-pair { grid-template-columns: 1fr; margin-top: 22px; max-width: 540px; gap: 22px; }
  .finish-tools { padding: 0; }
  .subheading { display: none; }
  .swatches { margin: 0 -5px 16px; }
  .swatches i { width: 40px; }
  .caption { font-size: 13px; }
  .actions { justify-content: center; margin-top: 18px; gap: 17px; }
}
@media(max-width:520px) {
  .canvas-button { min-height: 30px; padding: 0 10px; bottom: 8px; font-size: 11.5px; gap: 4px; }
  .canvas-button::after { content: ''; position: absolute; inset: -7px; }
  .canvas-button svg { width: 13px; height: 13px; }
  .motion, .left { left: 8px; }
  .compare, .right { right: 8px; }
  .side { top: 8px; font-size: 11px; padding: 0 10px; }
  .prompt { padding: 7px 15px 14px; }
  .prompt p { min-height: 6.16em; margin-top: 1px; }
}
</style>
