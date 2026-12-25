<script setup lang="ts">
import { ref } from 'vue'
import ProjectFigure from '~/components/ProjectFigure.vue'
import { galleries, type ProjectImage } from '#shared/images'

defineEmits<{ enlarge: [image: ProjectImage] }>()
const selected = ref(0)
</script>

<template>
  <section class="report-section">
    <h2 class="section-title">
      Scene composition
    </h2>
    <div
      role="group"
      aria-label="Scene type"
      class="scene-tabs tab-row gap-21px lt-article:gap-14px"
    >
      <button
        v-for="(gallery, index) in galleries"
        :key="gallery.name"
        class="tab-button lt-article:text-14px"
        :aria-pressed="selected === index"
        @click="selected = index"
      >
        {{ gallery.name }}
      </button>
    </div>
    <div
      id="gallery"
      class="image-grid article:gap-x-9px article:gap-y-23px lt-article:[&_figcaption]:(text-13px mt-5px)"
      aria-live="polite"
    >
      <ProjectFigure
        v-for="image in galleries[selected]!.images"
        :key="image.id"
        :image="image"
        cropped
        @enlarge="$emit('enlarge', $event)"
      />
    </div>
  </section>
</template>
