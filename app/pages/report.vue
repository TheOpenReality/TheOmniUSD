<script setup lang="ts">
import { NuxtLink } from '#components'
import ProjectCitation from '~/components/ProjectCitation.vue'
import { useAcademicSeo } from '~/composables/academicSeo'
import { useSitePath } from '~/composables/sitePath'
import { abstract, appName, publicationDate, reportFiles, reportTitle, researchGroup } from '#shared/project'

useAcademicSeo('report')
const sitePath = useSitePath()
</script>

<template>
  <main class="prose site-width pb-60px pt-32px lt-article:pt-16px">
    <nav
      class="text-14px mb-28px flex gap-12px items-center justify-between lt-article:mb-16px"
      aria-label="Project"
    >
      <NuxtLink
        class="site-link font-550 inline-flex gap-6px items-center"
        to="/"
      >
        <span aria-hidden="true">←</span> {{ appName }}
      </NuxtLink>
      <span class="text-muted">Technical report</span>
    </nav>
    <article>
      <h1 class="text-36px text-heading leading-[1.15] tracking-[-.045em] font-670 text-balance lt-article:text-25px">
        {{ reportTitle }}
      </h1>
      <p class="text-16px mt-12px lt-article:text-14px">
        <span class="font-550">{{ researchGroup }}</span> · <time :datetime="publicationDate">December 2026</time>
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
      <div class="text-14px mt-24px flex flex-wrap gap-x-22px gap-y-12px items-center">
        <a
          class="text-white font-550 px-18px py-11px rounded-full bg-heading hover:bg-accent"
          :href="sitePath(reportFiles.pdf)"
        >
          Read PDF (4.5 MB)
        </a>
        <a
          class="site-link"
          :href="sitePath(reportFiles.original)"
        >High-resolution PDF (51 MB)</a>
        <a
          class="site-link"
          download="TheOmniUSD.bib"
          :href="sitePath('report/TheOmniUSD.bib')"
        >Download BibTeX</a>
      </div>
      <ProjectCitation />
    </article>
  </main>
</template>
