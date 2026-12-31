<script setup lang="ts">
import { shallowRef, useTemplateRef } from 'vue'
import {
  AffiliationStrip, ApplicationVideos, ArticulatedAssets, LazyFilmPlayer, LazyImageViewer, MaterialEditor, NuxtLink,
  ProjectAuthors, ProjectCitation, ProjectFigure, ProjectHeader, ProjectIcon, SceneGallery, SimulationLearning,
} from '#components'
import { useAcademicSeo } from '~/composables/academicSeo'
import { useScrollReveal } from '~/composables/scrollReveal'
import type { Film } from '#shared/films'
import { collection, type ProjectImage } from '#shared/images'

useAcademicSeo('dataset')
useScrollReveal(useTemplateRef('content'))

const media = shallowRef<Film | ProjectImage>()
const authorList = useTemplateRef('authorList')
</script>

<template>
  <div>
    <ProjectHeader
      :dialog-open="!!media"
      @play="media = $event"
    />
    <main
      ref="content"
      class="site-width"
    >
      <AffiliationStrip @select="authorList?.highlight($event)" />
      <section
        id="abstract"
        data-reveal
        class="prose mt-38px scroll-mt-28px lt-article:mt-30px"
      >
        <h2 class="section-title">
          <NuxtLink
            to="/report/"
            aria-label="Read the full report abstract"
            class="transition-colors duration-200 hover:text-link"
          >Abstract</NuxtLink>
        </h2>
        <p class="body-copy">
          <strong>TheOmniUSD</strong> is a library of editable 3D assets for physics simulation. Our modeling plan
          covers <strong>100,000 structural variants</strong> across <strong>15,072 object types</strong> and
          <strong>10 categories</strong>. Each OpenUSD model describes how its parts fit together, which parts can
          move, and how far they can travel.
        </p>
        <p class="body-copy mt-12px">
          We build geometry, materials, collision shapes, and joints from a written specification and test the
          intended interactions in simulation. We use these assets to collect robot demonstrations, animate
          individual parts in response to player input, and inspect assemblies for industrial design.
        </p>
      </section>
      <ProjectFigure
        data-reveal
        class="panorama mt-36px [--image-ratio:3100/1201] lt-article:mt-26px"
        :image="collection"
        label="View 45 assets at full resolution"
        @enlarge="media = $event"
      />
      <ApplicationVideos
        data-reveal
        @play="media = $event"
      />
      <ArticulatedAssets
        data-reveal
        @enlarge="media = $event"
      />
      <MaterialEditor data-reveal />
      <SimulationLearning
        data-reveal
        @play="media = $event"
      />
      <SceneGallery
        data-reveal
        @enlarge="media = $event"
      />
      <section
        id="authors"
        data-reveal
        class="prose report-section text-center"
      >
        <h2 class="section-title">
          Authors
        </h2>
        <ProjectAuthors
          ref="authorList"
          expanded
        />
      </section>
      <ProjectCitation data-reveal />
    </main>
    <footer class="text-14px text-muted site-width mb-30px mt-44px text-center flex flex-wrap gap-x-22px gap-y-8px items-center justify-center lt-article:(mt-30px flex-col)">
      Build once. Inspect carefully. Deliver with evidence.
      <a
        class="group text-ink font-520 inline-flex gap-5px min-h-40px transition-colors duration-200 items-center hover:text-link"
        href="#top"
      >
        Back to top
        <ProjectIcon
          name="arrow-up"
          class="size-15px transition-transform motion-safe:group-hover:-translate-y-2px"
        />
      </a>
    </footer>
    <LazyFilmPlayer
      v-if="media && 'cues' in media"
      :initial-film="media"
      @close="media = undefined"
    />
    <LazyImageViewer
      v-else-if="media"
      :image="media"
      @close="media = undefined"
    />
  </div>
</template>
