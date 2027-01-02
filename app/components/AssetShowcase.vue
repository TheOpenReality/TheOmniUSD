<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { FeaturedPreview, ProjectIcon } from '#components'
import { type FeatureKind, featuredFilms } from '#shared/films'
import { collection } from '#shared/images'
import { reportFiles } from '#shared/project'
import { useSitePath } from '~/composables/sitePath'

defineProps<{ paused: boolean }>()
defineEmits<{ play: [kind: FeatureKind], enlarge: [] }>()
const sitePath = useSitePath()
const visible = shallowRef<FeatureKind[]>([])
const finished = shallowRef<FeatureKind[]>([])
const manual = shallowRef<FeatureKind | null>()
const active = computed(() => {
  if (manual.value !== undefined) return manual.value
  return featuredFilms.find(({ kind }) => visible.value.includes(kind) && !finished.value.includes(kind))?.kind
})

function observe(kind: FeatureKind, inView: boolean) {
  visible.value = inView ? [...visible.value, kind] : visible.value.filter(value => value !== kind)
}

function finish(kind: FeatureKind) {
  finished.value = [...finished.value, kind]
  if (manual.value === kind) manual.value = undefined
}
</script>

<template>
  <section
    id="showcase"
    aria-label="Project videos"
    class="video-pair mt-36px scroll-mt-28px lt-article:mt-26px"
  >
    <article
      v-for="item in featuredFilms"
      :key="item.kind"
    >
      <FeaturedPreview
        :item="item"
        :paused="paused"
        :active="active === item.kind"
        @visible="observe(item.kind, $event)"
        @toggle="manual = active === item.kind ? null : item.kind"
        @ended="finish(item.kind)"
        @play="$emit('play', item.kind)"
      />
      <h3>{{ item.heading }}</h3>
      <p>{{ item.description }}</p>
      <button
        v-if="item.kind === 'showcase'"
        type="button"
        class="more collection"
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
      <a
        v-else
        :href="sitePath(reportFiles.original)"
        target="_blank"
        rel="noopener"
        class="more"
      >
        Read the technical report
        <ProjectIcon
          name="arrow-up-right"
          class="size-16px"
        />
      </a>
    </article>
  </section>
</template>

<style scoped>
.video-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(16px, 2.4vw, 28px);
}
article { display: flex; flex-direction: column; align-items: flex-start; }
h3 {
  margin: 17px 0 6px;
  font-size: clamp(20px, 2vw, 24px);
  line-height: 1.26;
  font-weight: 610;
  letter-spacing: -.036em;
  text-wrap: balance;
  color: #171f2e;
}
p {
  color: #455162;
  font-size: clamp(15px, 1.4vw, 16px);
  line-height: 1.55;
  text-wrap: pretty;
  margin-bottom: 9px;
}
.more {
  margin-top: auto;
  min-height: 40px;
  display: inline-flex;
  gap: 8px;
  align-items: center;
  color: #164fbe;
  font-size: 14px;
  font-weight: 560;
}
.more:hover { text-decoration: underline; text-underline-offset: 3px; }
.collection img { width: 60px; border-radius: 4px; }
@media (max-width: 715px) {
  .video-pair { grid-template-columns: 1fr; gap: 24px; }
  h3 { margin-top: 13px; }
  p { margin-bottom: 4px; }
}
</style>
