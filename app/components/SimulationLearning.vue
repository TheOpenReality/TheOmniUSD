<script setup lang="ts">
import { InlineVideo, PolicyCharts, ProjectIcon } from '#components'
import { useSitePath } from '~/composables/sitePath'
import { type Film, trainingFilms } from '#shared/films'
import { reportFiles } from '#shared/project'
import { bowlStacking, figureNote, rehearsal, trainingSummary } from '#shared/research'

defineEmits<{ play: [film: Film] }>()

const sitePath = useSitePath()
const report = sitePath(reportFiles.original)
const [stackingIntro, stackingRate, stackingComparison] = bowlStacking.split('**')
</script>

<template>
  <section
    id="learning"
    class="report-section"
  >
    <h2 class="section-title">
      Learning from simulation
    </h2>
    <div class="pair article:mt-32px desk:grid-cols-[1.25fr_1fr]">
      <figure class="text-center">
        <InlineVideo
          class="aspect-4/3"
          path="materials/media/paired-pickup"
          label="Matched training demonstrations, clock above and ferry below"
          loop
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
            v-for="film in trainingFilms"
            :key="film.id"
            class="group site-link inline-flex gap-6px min-h-36px items-center"
            :href="sitePath(`assets/videos/${film.id}.mp4`)"
            aria-haspopup="dialog"
            @click.prevent="$emit('play', film)"
          >
            {{ film.label }}
            <ProjectIcon
              name="play"
              class="size-15px"
            />
          </a>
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
            <ProjectIcon
              name="arrow-up-right"
              class="external-arrow"
            />
          </a>
        </p>
      </div>
    </div>
    <div class="reverse pair article:mt-59px desk:grid-cols-[1fr_1.4fr]">
      <figure class="text-center order-2 lt-article:order-0">
        <InlineVideo
          class="aspect-16/9"
          path="assets/videos/microwave"
          label="Open-RUA microwave task with rehearsal"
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
          class="group text-15px site-link mt-12px inline-block"
          :href="`${report}#page=8`"
        >
          View the full comparison
          <ProjectIcon
            name="arrow-up-right"
            class="external-arrow"
          />
        </a>
      </div>
    </div>
  </section>
</template>
