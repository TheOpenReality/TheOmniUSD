<script setup lang="ts">
const paths = {
  'arrow-up-right': 'M5.5 18.5 18.5 5.5m-12 0h12v12',
  'arrow-left': 'M20 12H4m7-7-7 7 7 7',
  'arrow-up': 'M12 20V4m-7 7 7-7 7 7',
  'arrow-down': 'M12 4v16m-7-7 7 7 7-7',
  'chevron-left': 'm15.5 5-7 7 7 7',
  'chevron-right': 'm8.5 5 7 7-7 7',
  'close': 'M5.5 5.5 18.5 18.5m0-13-13 13',
  'play': 'M5.5 4.9c0-1.5 1.6-2.4 2.9-1.6l11.4 7.1a1.9 1.9 0 0 1 0 3.2L8.4 20.7c-1.3.8-2.9-.1-2.9-1.6Z',
  'pause': 'M5 5q0-1.5 1.5-1.5h1.7Q9.7 3.5 9.7 5v14q0 1.5-1.5 1.5H6.5Q5 20.5 5 19Zm9.3 0q0-1.5 1.5-1.5h1.7Q19 3.5 19 5v14q0 1.5-1.5 1.5h-1.7q-1.5 0-1.5-1.5Z',
  'code': 'm7 7-5 5 5 5M17 7l5 5-5 5M14.5 4l-5 16',
  'plug': 'm14.5 6 3-3m.5 6.5 3-3M10.5 6.5l7 7M12 8l-2 2a4 4 0 0 0 5.5 5.5l2-2M10 14l-2 2m1-5-4 4a3 3 0 0 0 4 4l3-3',
  'document': 'M13.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5L13.5 2Zm0 0v5a1.5 1.5 0 0 0 1.5 1.5h5M8 13h8m-8 4h6',
  'download': 'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
  'zoom': 'M17.5 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5M7.5 10.5h6m-3-3v6',
}

defineProps<{ name: keyof typeof paths }>()
</script>

<template>
  <svg
    class="shrink-0"
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path
      :d="paths[name]"
      :class="{ 'fill-current stroke-none': name === 'play' || name === 'pause' }"
    />
  </svg>
</template>
