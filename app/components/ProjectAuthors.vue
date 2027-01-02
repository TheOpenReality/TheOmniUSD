<script setup lang="ts">
import { shallowRef } from 'vue'
import { useSitePath } from '~/composables/sitePath'
import { authors, institutionMark, institutions } from '#shared/project'

const sitePath = useSitePath()
const selection = shallowRef<number>()

function toggleInstitution(id: number) {
  selection.value = selection.value === id ? undefined : id
}
</script>

<template>
  <div
    id="authors"
    class="byline"
    role="group"
    aria-label="Authors and affiliations"
  >
    <ol
      class="people"
      aria-label="Report authors"
    >
      <li
        v-for="{ name, affiliations } in authors"
        :key="name"
        :title="affiliations.length ? affiliations.map(id => institutions[id - 1]).join(', ') : undefined"
        :class="{ selected: selection && affiliations.includes(selection) }"
      >
        <span>{{ name }}</span><sup v-if="affiliations.length">{{ affiliations.join(',') }}</sup>
      </li>
    </ol>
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
          <span class="number">{{ index + 1 }}</span>
          <img
            :src="sitePath(institutionMark(index + 1))"
            width="50"
            height="30"
            alt=""
          >
          <span>{{ institution }}</span>
        </button>
      </li>
    </ol>
  </div>
</template>

<style scoped>
.byline {
  width: 100%;
  margin: 0 auto;
  scroll-margin-top: 32px;
  container-type: inline-size;
}
.people {
  display: flex;
  justify-content: center;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 6px 19px;
  font-size: 17px;
  line-height: 1.36;
  letter-spacing: -.021em;
  color: #202a3b;
  font-weight: 480;
}
.people li {
  white-space: nowrap;
  border-radius: 4px;
}
.people sup {
  font-size: .68em;
  margin-left: 2px;
}
.people sup, .number { color: #145ac2; font-weight: 550; }
.selected {
  background: #e0edff;
  color: #12469c;
  box-shadow: 0 0 0 3px #e0edff;
}
.institution-list {
  margin: 19px auto 0;
  border-block: 1px solid #dfe6f1;
  padding-block: 9px;
  display: grid;
  grid-template-columns: repeat(20, minmax(0, 1fr));
  column-gap: 10px;
}
.institution { grid-column: span 5; }
.institution:nth-child(n+9) { grid-column: span 4; }
.institution button {
  display: grid;
  grid-template-columns: 16px 50px minmax(0, 1fr);
  align-items: center;
  gap: 6px;
  width: 100%;
  height: 100%;
  min-height: 44px;
  padding: 4px 5px;
  text-align: left;
  border-radius: 8px;
  cursor: pointer;
  color: #354358;
  font-size: 15px;
  letter-spacing: -.012em;
  line-height: 1.21;
  text-wrap: balance;
}
.number {
  text-align: right;
  font-size: 12.75px;
  font-variant-numeric: tabular-nums;
}
.institution img {
  width: 100%;
  height: 30px;
  justify-self: center;
  object-fit: contain;
}
/* Balance the visible artwork inside a shared column. Width caps keep
   horizontal marks readable when the column shrinks on narrow screens. */
.institution img[src$="/03.png"] {
  max-width: 46px;
  mix-blend-mode: multiply; /* Manchester's white caption strip */
}
.institution img[src$="/04.png"] { transform: scale(.9); } /* CMU */
.institution img[src$="/06.svg"] { width: min(92%, 41px); } /* MIT */
.institution img[src$="/07.png"] { transform: scale(1.27); } /* INSAIT */
.institution img[src$="/08.png"] { transform: scale(1.36); } /* Columbia */
.institution img[src$="/09.png"] { transform: scale(.84); } /* Leeds */
.institution img[src$="/11.png"] { max-width: 48px; } /* NUS */
.institution img[src$="/12.png"] {
  /* Galway's seal is slightly off center in its white square. */
  width: auto;
  aspect-ratio: 1;
  clip-path: circle(42.9% at 49.8% 50.5%);
  transform: scale(1.12);
}
.institution img[src$="/14.png"] { max-width: 45px; } /* EPFL */
.institution button:hover { background: #f1f6ff; }
.institution button[aria-pressed="true"] { background: #e2efff; color: #12469c; }
@container (width >= 934px) {
  .institution:nth-child(11) { grid-column: span 5; }
  .institution:last-child { grid-column: span 3; }
}
@container (934px <= width < 1024px) {
  .people { column-gap: 16px; }
  .institution button { padding-inline: 2px; gap: 5px; }
}
@container (width < 934px) {
  .people { font-size: 16px; gap: 5px 14px; }
  .institution-list { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .institution:nth-child(n) { grid-column: span 2; }
  .institution:nth-child(n+10) { grid-column: span 3; }
}
@container (width < 691px) {
  .people { font-size: 15px; gap: 6px 12px; }
  .institution-list { grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 6px; margin-top: 16px; }
  .institution:nth-child(n) { grid-column: auto; }
  .institution:last-child { grid-column: 1 / -1; justify-self: center; }
  .institution button { font-size: 14px; min-height: 44px; padding: 4px 2px; gap: 5px; grid-template-columns: 15px 39px minmax(0, 1fr); }
  .institution img { height: 26px; }
}
@container (width < 435px) {
  .people { font-size: 14px; gap: 6px 8px; }
  .institution button { font-size: 13.25px; grid-template-columns: 14px 34px minmax(0, 1fr); gap: 4px; padding-inline: 0; }
  .institution img { height: 24px; }
  .number { font-size: 11.5px; }
}
@container (width < 322px) {
  .institution button { font-size: 12.75px; grid-template-columns: 13px 28px minmax(0, 1fr); gap: 3px; }
  .institution img { height: 23px; }
}
</style>
