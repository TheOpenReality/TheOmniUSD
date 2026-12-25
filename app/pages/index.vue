<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { NuxtLink, PolicyCharts } from '#components'
import ApplicationVideos from '~/components/ApplicationVideos.vue'
import FilmPlayer from '~/components/FilmPlayer.vue'
import ProjectCitation from '~/components/ProjectCitation.vue'
import ProjectFigure from '~/components/ProjectFigure.vue'
import ProjectHeader from '~/components/ProjectHeader.vue'
import SceneGallery from '~/components/SceneGallery.vue'
import { useInlineVideos } from '~/composables/media'
import { useAcademicSeo } from '~/composables/academicSeo'
import { useSitePath } from '~/composables/sitePath'
import { collection, details, type ProjectImage } from '#shared/images'
import { reportFiles } from '#shared/project'
import { bowlStacking, figureNote, rehearsal, trainingSummary } from '#shared/research'

useAcademicSeo('dataset')

const sitePath = useSitePath()
const report = sitePath(reportFiles.original)
const [stackingIntro, stackingRate, stackingComparison] = bowlStacking.split('**')
const film = ref<string>()
const enlarged = ref<ProjectImage>()
const imageDialog = useTemplateRef('imageDialog')
useInlineVideos(useTemplateRef('main'))

function enlarge(image: ProjectImage) {
  enlarged.value = image
  imageDialog.value?.showModal()
}
</script>

<template>
  <div>
    <ProjectHeader
      :dialog-open="!!film || !!enlarged"
      @play="film = $event"
    />
    <main
      ref="main"
      class="site-width"
    >
      <section
        id="abstract"
        class="prose mt-52px scroll-mt-28px"
      >
        <h2 class="section-title">
          <NuxtLink
            to="/report/"
            aria-label="Read the full report abstract"
            class="hover:text-link"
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
        class="panorama mt-36px lt-article:mt-26px"
        :image="collection"
        label="View 45 assets at full resolution"
        @enlarge="enlarge"
      />
      <ApplicationVideos @play="film = $event" />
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
          <figure class="text-center">
            <video
              class="clip-video aspect-8/5"
              data-loop
              playsinline
              muted
              loop
              controls
              preload="none"
              aria-label="Headband extension and ear cup swivel"
              :poster="sitePath('materials/media/headphones.webp')"
              :src="sitePath('materials/media/headphones.mp4')"
            />
            <figcaption class="caption body-copy px-4px text-left">
              <strong>Headphones.</strong> The sliders extend 20 mm and the ear cups swivel 90°.
            </figcaption>
          </figure>
          <figure class="text-center">
            <video
              class="clip-video aspect-8/5"
              data-loop
              playsinline
              muted
              loop
              controls
              preload="none"
              aria-label="The two latches release and the lid opens"
              :poster="sitePath('materials/media/record-player.webp')"
              :src="sitePath('materials/media/record-player.mp4')"
            />
            <figcaption class="caption body-copy px-4px text-left">
              <strong>Record player.</strong> The lid opens 100° and the raised tonearm turns 36°.
            </figcaption>
          </figure>
        </div>

        <div class="details image-grid article:gap-16px lt-article:[&_figcaption]:(text-13px mt-5px)">
          <ProjectFigure
            v-for="image in details"
            :key="image.id"
            :image="image"
            @enlarge="enlarge"
          />
        </div>
      </section>
      <section
        id="learning"
        class="report-section"
      >
        <h2 class="section-title">
          Learning from simulation
        </h2>
        <div class="pair article:mt-32px desk:grid-cols-[1.25fr_1fr]">
          <figure class="text-center">
            <video
              class="clip-video aspect-4/3"
              controls
              playsinline
              muted
              loop
              data-loop
              preload="none"
              :poster="sitePath('materials/media/paired-pickup.webp')"
              :src="sitePath('materials/media/paired-pickup.mp4')"
              aria-label="Matched training demonstrations, clock above and ferry below"
            />
            <figcaption class="caption">
              Head camera (left) and wrist camera (right).
            </figcaption>
          </figure>
          <div>
            <h3 class="subheading">
              One layout, two instructions
            </h3>
            <p class="body-copy">
              We reset the same ten objects between demonstrations. In the top row the left arm picks up the red
              chess clock. In the bottom row the right arm reaches for the blue and white ferry.
            </p>
            <p class="body-copy mt-12px">
              {{ trainingSummary }}
            </p>
            <p class="jump text-15px mt-12px flex flex-wrap gap-22px items-center">
              <a
                class="site-link"
                :href="sitePath('assets/videos/clock.mp4')"
              >Chess clock <svg
                class="align-[-.12em] hero-icon size-1em"
                aria-hidden="true"
              ><use href="#arrow" /></svg></a><a
                class="site-link"
                :href="sitePath('assets/videos/ferry.mp4')"
              >Toy ferry <svg
                class="align-[-.12em] hero-icon size-1em"
                aria-hidden="true"
              ><use href="#arrow" /></svg></a>
            </p>
          </div>
        </div>
        <div
          id="policy-results"
          class="scroll-mt-28px"
        >
          <div class="prose">
            <h3 class="subheading">
              Closed-loop task success
            </h3>
            <p class="body-copy">
              Training with TheOmniUSD demonstrations improved pickup success for both π<sub class="text-[.7em] align-sub static">0.5</sub> and ACT across all three training seeds.
              In a separate experiment with one training seed, we trained the world action model InternW0-Δ to stack three bowls with the ARX X5.
            </p>
          </div>
          <PolicyCharts />
          <div class="prose">
            <p class="note text-14px text-muted">
              <strong>Figure 7.</strong> {{ figureNote }}
            </p>
            <p class="body-copy mt-20px">
              {{ stackingIntro }}<strong>{{ stackingRate }}</strong>{{ stackingComparison }}
            </p>
            <p class="jump text-15px mt-12px">
              <a
                class="group site-link inline-flex gap-6px min-h-36px items-center"
                :href="`${report}#page=7`"
              >
                Training and evaluation details
                <svg
                  class="align-[-.12em] hero-icon size-1em"
                  aria-hidden="true"
                ><use href="#arrow" /></svg>
              </a>
            </p>
          </div>
        </div>
        <div class="reverse pair article:mt-59px desk:grid-cols-[1fr_1.4fr]">
          <figure class="text-center order-2 lt-article:order-0">
            <video
              class="clip-video aspect-16/9"
              aria-label="Open-RUA microwave task with rehearsal"
              controls
              playsinline
              muted
              preload="none"
              :poster="sitePath('assets/videos/microwave.webp')"
              :src="sitePath('assets/videos/microwave.mp4')"
            />
            <figcaption class="caption">
              Open-RUA · Microwave M2, placement 2
            </figcaption>
          </figure>
          <div>
            <h3 class="subheading">
              Rehearsing on a different appliance
            </h3>
            <p class="body-copy">
              We recorded three rehearsals on one microwave. JustRUA and Open-RUA then used these records to
              operate three other models with fixed policy weights.
            </p>
            <p class="body-copy mt-12px">
              {{ rehearsal }}
            </p>
            <a
              class="text-15px site-link mt-12px inline-block"
              :href="`${report}#page=8`"
            >View the full comparison <svg
              class="align-[-.12em] hero-icon size-1em"
              aria-hidden="true"
            ><use href="#arrow" /></svg></a>
          </div>
        </div>
      </section>

      <SceneGallery @enlarge="enlarge" />
      <ProjectCitation />
    </main>
    <footer class="text-14px text-[#63707c] site-width mb-30px mt-50px text-center">
      Build once. Inspect carefully. Deliver with evidence.<a
        class="site-link ml-22px lt-article:(my-8px ml-0 block)"
        href="#top"
      >Back to top ↑</a>
    </footer>
    <dialog
      ref="imageDialog"
      class="modal bg-transparent max-h-92vh overflow-visible"
      aria-label="Expanded image"
      @click="imageDialog?.close()"
      @close="enlarged = undefined"
    >
      <button
        aria-label="Close image"
        class="text-24px text-[#151b22] leading-40px rounded-full bg-white w-40px cursor-pointer right-16px top-12px fixed"
      >
        ×
      </button>
      <img
        v-if="enlarged"
        class="max-h-86vh max-w-94vw w-full object-contain"
        :src="sitePath(`assets/${enlarged.id}.webp`)"
        :alt="enlarged.alt"
      >
    </dialog>
    <FilmPlayer
      v-if="film"
      :initial-film="film"
      @close="film = undefined"
    />
  </div>
</template>
