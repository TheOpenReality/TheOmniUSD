<script setup lang="ts">
import type { ProjectImage } from '#shared/images'
import { useSitePath } from '~/composables/sitePath'

defineProps<{ image: ProjectImage, label?: string, cropped?: boolean }>()
defineEmits<{ enlarge: [image: ProjectImage] }>()
const sitePath = useSitePath()
</script>

<template>
  <figure class="text-center">
    <button
      :data-enlarge="image.id"
      class="rounded-5px w-full block cursor-zoom-in relative overflow-hidden"
      :aria-label="label"
      aria-haspopup="dialog"
      @click="$emit('enlarge', image)"
    >
      <img
        loading="lazy"
        class="w-full"
        :class="{ 'aspect-8/5 object-cover': cropped }"
        :alt="image.alt"
        :src="sitePath(`assets/${image.id}.webp`)"
      >
    </button>
    <figcaption class="caption">
      {{ image.caption ?? image.alt }}
    </figcaption>
  </figure>
</template>
