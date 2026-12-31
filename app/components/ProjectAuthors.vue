<script setup lang="ts">
import { ProjectIcon } from '#components'
import { authors, institutions } from '#shared/project'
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
        <span>{{ name }}</span><sup class="text-[.68em] text-link tracking-normal font-550 ml-2px">{{ affiliations.join(',') }}</sup>
      </li>
    </ol>
    <details class="group mt-7px">
      <summary class="text-14px site-link font-520 mx-auto list-none flex gap-5px min-h-40px w-fit cursor-pointer items-center [&::-webkit-details-marker]:hidden">
        Affiliations
        <ProjectIcon
          name="chevron-right"
          class="size-15px rotate-90 transition-transform group-open:rotate-270"
        />
      </summary>
      <ol
        class="text-14px text-muted leading-[1.5] mt-10px text-left gap-26px columns-2 lt-article:columns-1"
        aria-label="Institutions"
      >
        <li
          v-for="(institution, index) in institutions"
          :key="institution"
          class="pb-7px flex gap-8px break-inside-avoid"
        >
          <span class="text-link font-550 text-right shrink-0 w-20px tabular-nums">{{ index + 1 }}</span>
          {{ institution }}
        </li>
      </ol>
    </details>
  </div>
</template>
