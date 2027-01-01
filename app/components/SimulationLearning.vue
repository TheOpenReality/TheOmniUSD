<script setup lang="ts">
import { InlineVideo, PolicyCharts, ProjectIcon } from '#components'
import { useSitePath } from '~/composables/sitePath'
import { type Film, trainingFilms } from '#shared/films'
import { physicalIntelligenceUrl, reportFiles } from '#shared/project'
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
        <p class="jump text-15px mt-12px flex flex-wrap gap-22px items-center">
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
          <a
            class="group site-link inline-flex gap-6px min-h-36px items-center"
            :href="physicalIntelligenceUrl"
            target="_blank"
            rel="noopener"
          >
            Physical Intelligence on GitHub
            <ProjectIcon
              name="arrow-up-right"
              class="external-arrow"
            />
          </a>
        </p>
      </div>
    </div>
    <div
      id="rua"
      class="reverse pair scroll-mt-28px article:mt-59px desk:grid-cols-[1fr_1.28fr]"
    >
      <figure class="text-center order-2 lt-article:order-0">
        <InlineVideo
          class="aspect-[96/67]"
          :path="rehearsal.video"
          label="Open-RUA using its own notes to load and start a drop-down microwave"
          loop
        />
        <figcaption class="caption text-balance">
          {{ rehearsal.caption }}
          <span class="text-14px text-muted mt-4px block">{{ rehearsal.task }}</span>
        </figcaption>
      </figure>
      <div>
        <h3 class="subheading">
          {{ rehearsal.title }}
        </h3>
        <p class="body-copy">
          {{ rehearsal.setup }}
        </p>
        <table
          class="text-15px my-16px text-right w-full tabular-nums"
          aria-label="Successful microwave tasks in nine matched cases per agent"
        >
          <thead class="text-14px text-muted">
            <tr>
              <th
                scope="col"
                class="font-500 pb-6px text-left"
              >
                Task success
              </th>
              <th
                scope="col"
                class="font-500 pb-6px"
              >
                Task only
              </th>
              <th
                scope="col"
                class="font-500 pb-6px"
              >
                With own notes
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in rehearsal.results"
              :key="row.agent"
              class="border-t border-[#dce1ea]"
            >
              <th
                scope="row"
                class="font-550 py-7px text-left"
              >
                {{ row.agent }}
              </th>
              <td>{{ row.direct }}</td>
              <td class="text-accent font-650">
                {{ row.notes }}
              </td>
            </tr>
          </tbody>
        </table>
        <p class="body-copy">
          {{ rehearsal.finding }}
        </p>
        <a
          class="group text-15px site-link mt-12px inline-block"
          :href="`${report}#page=8`"
        >
          Results by microwave model
          <ProjectIcon
            name="arrow-up-right"
            class="external-arrow"
          />
        </a>
      </div>
    </div>
  </section>
</template>
