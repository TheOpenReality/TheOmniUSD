<script setup lang="ts">
import { GroupTabs, ProjectFigure } from '#components'
import { galleries, type ProjectImage } from '#shared/images'

defineEmits<{ enlarge: [image: ProjectImage] }>()
</script>

<template>
  <section class="report-section">
    <h2 class="section-title">
      Scene composition
    </h2>
    <GroupTabs
      v-slot="{ group: gallery, active }"
      :groups="galleries"
      aria-label="Scene type"
      class="scene-tabs"
    >
      <div
        :id="active ? 'gallery' : undefined"
        class="image-grid article:gap-x-9px article:gap-y-23px lt-article:[&_figcaption]:(text-13px mt-5px)"
        aria-live="polite"
      >
        <ProjectFigure
          v-for="image in gallery.images"
          :key="image.id"
          :image="image"
          cropped
          @enlarge="$emit('enlarge', $event)"
        />
      </div>
    </GroupTabs>
  </section>
</template>
