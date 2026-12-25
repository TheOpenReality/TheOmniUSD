<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
import { ProjectIcon } from '#components'

defineProps<{ kind: 'video' | 'image', count: number }>()
defineEmits<{ close: [], step: [delta: number] }>()
defineSlots<{ default: (props: { close: () => void }) => unknown }>()

const dialog = useTemplateRef('dialog')
const controls = [
  { id: 'prev-film', label: 'Previous', icon: 'chevron-left', delta: -1 },
  { id: 'next-film', label: 'Next', icon: 'chevron-right', delta: 1 },
] as const

function close() {
  dialog.value?.close()
}

onMounted(() => dialog.value?.showModal())
</script>

<template>
  <dialog
    ref="dialog"
    class="modal bg-transparent max-h-none overflow-visible"
    :class="{ multiple: count > 1 }"
    @click.self="close"
    @keydown.left.prevent="$emit('step', -1)"
    @keydown.right.prevent="$emit('step', 1)"
    @close="$emit('close')"
  >
    <slot :close />
    <template v-if="count > 1">
      <button
        v-for="{ id, label, icon, delta } in controls"
        :id="kind === 'video' ? id : undefined"
        :key="label"
        type="button"
        :aria-label="`${label} ${kind}`"
        class="player-button"
        :class="delta < 0 ? 'previous' : 'next'"
        @click="$emit('step', delta)"
      >
        <ProjectIcon
          :name="icon"
          class="size-20px"
        />
      </button>
    </template>
  </dialog>
</template>

<style scoped>
.multiple[open] {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  place-items: center;
}

.player-button {
  position: relative;
  grid-area: 1 / 1;
  justify-self: end;
  translate: calc(100% + 16px) calc(var(--toolbar-height, 0px) / -2);
}

.previous {
  justify-self: start;
  translate: calc(-100% - 16px) calc(var(--toolbar-height, 0px) / -2);
}

@media (max-width: 760px) and (orientation: portrait), (max-width: 520px) {
  .multiple[open] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 14px;
  }

  .player-button {
    grid-row: 2;
    translate: none;
    justify-self: end;
  }

  .next {
    grid-column: 2;
    justify-self: start;
  }
}
</style>
