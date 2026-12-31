<script setup lang="ts">
import { useSitePath } from '~/composables/sitePath'
import { institutionMark, institutions } from '#shared/project'

defineEmits<{ select: [id: number] }>()
const sitePath = useSitePath()
</script>

<template>
  <nav
    aria-label="Author affiliations"
    class="affiliations"
  >
    <p aria-hidden="true">
      Author affiliations
    </p>
    <div class="marks">
      <a
        v-for="(name, index) in institutions"
        :key="name"
        href="#authors"
        :title="name"
        :aria-label="'Show authors from ' + name"
        @click.exact="$emit('select', index + 1)"
      >
        <img
          :src="sitePath(institutionMark(index + 1))"
          width="76"
          height="36"
          alt=""
          loading="lazy"
        >
      </a>
    </div>
  </nav>
</template>

<style scoped>
.affiliations {
  margin: 38px auto 0;
  max-width: 1020px;
  container-type: inline-size;
}
.affiliations p {
  display: flex;
  gap: 20px;
  align-items: center;
  color: #606c7e;
  font-size: 13px;
  font-weight: 500;
}
.affiliations p::before, .affiliations p::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #e1e6ee;
}
.marks {
  margin-top: 13px;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 8px;
}
.marks a {
  display: grid;
  place-items: center;
  min-height: 54px;
  border-radius: 10px;
  padding: 4px;
  transition: background-color .18s;
}
.marks a:is(:hover,:focus-visible) { background: #edf4fc; }
.marks img {
  width: 100%;
  height: 36px;
  object-fit: contain;
  transition: transform .18s;
}
.marks a:is(:hover,:focus-visible) img { transform: translateY(-2px); }
@container (width < 820px) {
  .marks {
    max-width: 540px;
    margin-inline: auto;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 4px;
  }
  .marks a { min-height: 48px; }
  .marks img { height: 30px; }
}
@container (width < 420px) {
  .marks { margin-top: 9px; gap: 3px; }
  .marks a { padding: 2px; min-height: 44px; }
  .marks img { height: 26px; }
}
</style>
