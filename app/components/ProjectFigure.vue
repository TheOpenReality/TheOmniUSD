<script setup lang="ts">
import { ProjectIcon } from '#components'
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
      class="group media-corner w-full block cursor-zoom-in relative overflow-hidden"
      :aria-label="label"
      aria-haspopup="dialog"
      @click="$emit('enlarge', image)"
    >
      <img
        loading="lazy"
        class="w-full motion-safe:([transition:scale_.45s_cubic-bezier(.2,.8,.2,1)] group-active:scale-99)"
        :class="cropped ? 'aspect-8/5 object-cover motion-safe:group-hover:scale-104' : '[aspect-ratio:auto_var(--image-ratio,8/5)]'"
        :alt="image.alt"
        :src="sitePath(`assets/${image.id}.webp`)"
      >
      <span class="media-badge opacity-0 pointer-events-none transition-opacity duration-200 bottom-10px right-10px group-focus-visible:opacity-100 group-hover:opacity-100">
        <ProjectIcon
          name="zoom"
          class="size-18px"
        />
      </span>
    </button>
    <figcaption class="caption">
      {{ image.caption ?? image.alt }}
    </figcaption>
  </figure>
</template>
