<script setup lang="ts">
import { shallowRef, useTemplateRef } from 'vue'
import { ProjectIcon } from '#components'
import { authors, institutionMark, institutions } from '#shared/project'
import { useSitePath } from '~/composables/sitePath'

defineProps<{ expanded?: boolean }>()
const sitePath = useSitePath()
const selection = shallowRef<number>()
const details = useTemplateRef('details')

function highlight(id: number) {
  if (details.value) details.value.open = true
  selection.value = id
}

function clearOnClose() {
  if (!details.value?.open) selection.value = undefined
}

defineExpose({ highlight })

function toggleInstitution(id: number) {
  selection.value = selection.value === id ? undefined : id
}
</script>

<template>
  <div class="byline">
    <ol
      class="text-16px leading-[1.95] text-balance lt-article:text-14px"
      aria-label="Report authors"
    >
      <li
        v-for="{ name, affiliations } in authors"
        :key="name"
        class="mx-7px inline-block whitespace-nowrap lt-article:mx-5px"
        :title="affiliations.map(id => institutions[id - 1]).join(', ')"
      >
        <span :class="{ selected: selection && affiliations.includes(selection) }">{{ name }}</span><sup class="text-[.68em] text-link tracking-normal font-550 ml-2px">{{ affiliations.join(',') }}</sup>
      </li>
    </ol>
    <details
      ref="details"
      class="group mt-14px"
      :open="expanded"
      @toggle="clearOnClose"
    >
      <summary class="text-14px site-link font-520 mx-auto list-none flex gap-5px min-h-40px w-fit cursor-pointer items-center [&::-webkit-details-marker]:hidden">
        Affiliations
        <ProjectIcon
          name="chevron-right"
          class="size-15px rotate-90 transition-transform group-open:rotate-270"
        />
      </summary>
      <ol
        class="institution-list"
        aria-label="Institutions"
      >
        <li
          v-for="(institution, index) in institutions"
          :key="institution"
          class="institution"
        >
          <button
            type="button"
            :aria-pressed="selection === index + 1"
            :title="'Highlight authors from ' + institution"
            @click="toggleInstitution(index + 1)"
          >
            <span class="text-link font-550 text-right tabular-nums">{{ index + 1 }}</span>
            <img
              :src="sitePath(institutionMark(index + 1))"
              width="54"
              height="30"
              alt=""
              loading="lazy"
            >
            <span>{{ institution }}</span>
          </button>
        </li>
      </ol>
    </details>
  </div>
</template>

<style scoped>
.byline { container-type: inline-size; }
.selected {
  background: #e2efff;
  color: #12469c;
  border-radius: 4px;
  box-shadow: 0 0 0 3px #e2efff;
}
.institution-list {
  display: grid;
  grid-template-rows: repeat(6, auto);
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-flow: column;
  column-gap: 32px;
  margin-top: 11px;
}
.institution {
  border-top: 1px solid #e8edf3;
}
.institution button {
  display: grid;
  grid-template-columns: 18px 54px auto;
  gap: 12px;
  align-items: center;
  width: 100%;
  min-height: 55px;
  padding: 8px 6px;
  color: #344052;
  font-size: 14px;
  letter-spacing: -.01em;
  text-align: left;
  line-height: 1.35;
  cursor: pointer;
}
.institution img {
  width: 54px;
  height: 30px;
  object-fit: contain;
}
.institution button:hover { background: #f6f9fd; }
.institution button[aria-pressed="true"] { background: #eaf3ff; color: #12469c; }
@container (width < 742px) {
  .institution-list { grid-template-columns: 1fr; grid-template-rows: none; grid-auto-flow: row; }
  .institution button { min-height: 49px; padding: 7px 4px; gap: 8px; }
}
</style>
