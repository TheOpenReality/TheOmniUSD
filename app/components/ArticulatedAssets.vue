<script setup lang="ts">
import { InlineVideo, ProjectFigure } from '#components'
import { details, type ProjectImage } from '#shared/images'

defineEmits<{ enlarge: [image: ProjectImage] }>()

const clips = [
  {
    path: 'materials/media/headphones',
    label: 'Headband extension and ear cup swivel',
    title: 'Headphones',
    caption: 'The sliders extend 20 mm and the ear cups swivel 90°.',
  },
  {
    path: 'materials/media/record-player',
    label: 'The two latches release and the lid opens',
    title: 'Record player',
    caption: 'The lid opens 100° and the raised tonearm turns 36°.',
  },
]
</script>

<template>
  <section
    id="articulation"
    class="report-section"
  >
    <h2 class="section-title">
      Articulated assets
    </h2>
    <p class="body-copy prose">
      A pair of headphones folds flat. A record player opens, then its tonearm swings over the platter. We
      rendered the moving parts in Blender using the joint axes, pivots, and limits from each USD file.
    </p>
    <div class="clips my-26px gap-16px grid grid-cols-2 lt-article:(gap-18px grid-cols-1)">
      <figure
        v-for="clip in clips"
        :key="clip.path"
        class="text-center"
      >
        <InlineVideo
          class="aspect-8/5"
          :path="clip.path"
          :label="clip.label"
          loop
        />
        <figcaption class="caption body-copy px-4px text-left">
          <strong>{{ clip.title }}.</strong> {{ clip.caption }}
        </figcaption>
      </figure>
    </div>
    <div class="details image-grid article:gap-16px lt-article:[&_figcaption]:(text-13px mt-5px)">
      <ProjectFigure
        v-for="image in details"
        :key="image.id"
        :image="image"
        @enlarge="$emit('enlarge', $event)"
      />
    </div>
  </section>
</template>
