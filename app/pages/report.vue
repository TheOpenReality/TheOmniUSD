<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { NuxtLink, ProjectAuthors, ProjectCitation, ProjectIcon } from '#components'
import { useAcademicSeo } from '~/composables/academicSeo'
import { useScrollReveal } from '~/composables/scrollReveal'
import { useSitePath } from '~/composables/sitePath'
import { abstract, appName, publicationDate, publicationLabel, reportFiles, reportPdfSize, reportTitle, researchGroup } from '#shared/project'

useAcademicSeo('report')
useScrollReveal(useTemplateRef('content'))
const sitePath = useSitePath()
</script>

<template>
  <main
    ref="content"
    class="prose site-width pb-60px pt-32px lt-article:pt-16px"
  >
    <nav
      class="text-14px mb-28px flex gap-12px items-center justify-between lt-article:mb-16px"
      aria-label="Project"
    >
      <NuxtLink
        class="group site-link font-550 inline-flex gap-6px min-h-40px items-center"
        to="/"
      >
        <ProjectIcon
          class="size-17px transition-transform motion-safe:group-hover:-translate-x-2px"
          name="arrow-left"
        />
        {{ appName }}
      </NuxtLink>
      <span class="text-muted">Technical report</span>
    </nav>
    <article>
      <h1 class="text-36px text-heading leading-[1.15] tracking-[-.045em] font-670 text-balance lt-article:text-25px">
        {{ reportTitle }}
      </h1>
      <ProjectAuthors
        id="authors"
        class="mx--7px mt-17px scroll-mt-28px lt-article:mx--5px [&_summary]:mx-7px! lt-article:[&_summary]:mx-5px!"
      />
      <p class="text-14px text-muted mt-5px">
        Published by <span class="font-550 whitespace-nowrap">{{ researchGroup }}</span> <span class="lt-article:hidden">· </span><time
          :datetime="publicationDate"
          class="whitespace-nowrap lt-article:block"
        >{{ publicationLabel }}</time>
      </p>
      <h2 class="subheading mt-28px lt-article:mt-16px">
        Abstract
      </h2>
      <div class="text-body space-y-12px lt-article:(text-15px leading-[1.46])">
        <p
          v-for="paragraph in abstract"
          :key="paragraph"
        >
          {{ paragraph }}
        </p>
      </div>
      <div class="text-14px mt-26px flex flex-wrap gap-x-22px gap-y-12px items-center lt-article:(gap-x-16px gap-y-8px)">
        <a
          class="primary-action"
          :href="sitePath(reportFiles.pdf)"
        >
          <ProjectIcon
            name="document"
            class="size-17px"
          />
          Read PDF ({{ reportPdfSize }})
        </a>
        <a
          class="group site-link inline-flex gap-5px min-h-40px items-center"
          :href="sitePath(reportFiles.original)"
        >
          High-resolution PDF (51 MB)
          <ProjectIcon
            name="arrow-up-right"
            class="external-arrow"
          />
        </a>
        <a
          class="group site-link inline-flex gap-6px min-h-40px items-center"
          download="TheOmniUSD.bib"
          :href="sitePath(reportFiles.bibtex)"
        >
          Download BibTeX
          <ProjectIcon
            name="download"
            class="size-16px transition-transform motion-safe:group-hover:translate-y-2px"
          />
        </a>
      </div>
      <ProjectCitation data-reveal />
    </article>
  </main>
</template>
