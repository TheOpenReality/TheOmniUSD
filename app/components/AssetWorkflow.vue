<script setup lang="ts">
import { useElementVisibility, useMediaQuery } from '@vueuse/core'
import { computed, shallowRef, useTemplateRef } from 'vue'
import { ProjectIcon } from '#components'
import { useMediaPreferences } from '~/composables/media'
import { useSitePath } from '~/composables/sitePath'

const props = defineProps<{ paused: boolean }>()
defineEmits<{ play: [at: number] }>()
const sitePath = useSitePath()
const { pageVisible, autoplay } = useMediaPreferences()
const visible = useElementVisibility(useTemplateRef('examples'))
const canHover = useMediaQuery('(hover: hover) and (pointer: fine)')
const hover = shallowRef('')
const active = computed(() => canHover.value && visible.value && pageVisible.value && autoplay.value && !props.paused ? hover.value : '')
const examples = [
  { key: 'drawer', at: 21, title: 'Test a sliding joint', copy: 'After a rail adjustment, the drawer travels 129.92 mm, within the 129–131 mm target.' },
  { key: 'engines', at: 42, title: 'Compare three physics engines', copy: 'The same marble run in MuJoCo, PhysX, and Newton.' },
  { key: 'drill', at: 61, title: 'Edit a drill', copy: 'Change the finish and battery pack while keeping all 13 joints.' },
]
</script>

<template>
  <section
    id="workflow"
    ref="examples"
    class="report-section"
  >
    <h2 class="section-title">
      From specification to simulation
    </h2>
    <div class="examples">
      <button
        v-for="example in examples"
        :key="example.key"
        type="button"
        class="sample"
        aria-haspopup="dialog"
        @pointerenter="hover = ($event.pointerType === 'mouse') ? example.key : ''"
        @pointerleave="hover = ''"
        @focus="hover = (($event.target as HTMLElement).matches(':focus-visible')) ? example.key : ''"
        @blur="hover = ''"
        @click="$emit('play', example.at)"
      >
        <span class="thumbnail media-corner">
          <img
            :src="sitePath('assets/film/showcase-' + example.key + '.webp')"
            loading="lazy"
            alt=""
          >
          <video
            v-if="active === example.key"
            :src="sitePath('assets/film/showcase-' + example.key + '.mp4')"
            muted
            autoplay
            playsinline
            loop
            aria-hidden="true"
          />
          <span class="stamp">
            <ProjectIcon
              name="play"
              class="size-12px"
            />
            {{ example.at < 60 ? '0:' + example.at : '1:01' }}
          </span>
        </span>
        <span class="words">
          <strong>{{ example.title }}</strong>
          {{ example.copy }}
        </span>
      </button>
    </div>
  </section>
</template>

<style scoped>
.examples { display: grid; grid-template-columns: 1.51fr 2.33fr 1.02fr; gap: 16px; margin-top: 28px; }
.sample { display: block; width: 100%; text-align: left; align-self: start; }
.thumbnail { position: relative; display: block; overflow: hidden; background: #e7ecec; }
.thumbnail img { display: block; width: 100%; }
.thumbnail, .words { pointer-events: none; }
.thumbnail { aspect-ratio: 1274 / 846; }
.sample:nth-child(2) .thumbnail { aspect-ratio: 1920 / 824; }
.sample:nth-child(3) .thumbnail { aspect-ratio: 1056 / 1044; }
.thumbnail img, .thumbnail video { height: 100%; object-fit: contain; }
.thumbnail video { position: absolute; inset: 0; width: 100%; }
.stamp {
  display: flex;
  align-items: center;
  gap: 5px;
  position: absolute;
  top: 9px;
  left: 9px;
  font-size: 12px;
  font-weight: 550;
  font-variant-numeric: tabular-nums;
  padding: 4px 9px;
  color: white;
  border-radius: 18px;
  background: #101827a8;
}
.words { display: block; color: #4b5666; font-size: 15px; line-height: 1.5; margin: 12px 4px 0; }
.words strong { display: block; color: #171f2e; font-size: 17px; margin-bottom: 4px; font-weight: 610; letter-spacing: -.02em; }
.sample:is(:hover, :focus-visible) strong { color: #1556bf; }
.sample:is(:hover, :focus-visible) .stamp { background: #1556bf; }
@media (max-width: 830px) {
  .examples { grid-template-columns: 1fr; margin-top: 18px; gap: 24px; }
  .sample { display: flex; align-items: center; gap: 16px; }
  .thumbnail { flex: 0 0 48%; }
  .words { margin: 0; }
}
@media (max-width: 600px) {
  .sample { display: block; }
  .thumbnail { max-height: 245px; width: 100%; }
  .thumbnail img, .thumbnail video { max-height: 245px; object-fit: contain; }
  .words { margin-top: 10px; }
  .words strong { margin-bottom: 1px; }
}
</style>
