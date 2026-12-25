<script setup lang="ts">
import { useHead } from '#app'
import { useSitePath } from '~/composables/sitePath'
import { policyPlots } from '#shared/research'

const sitePath = useSitePath()
useHead({
  link: [
    { rel: 'preload', href: sitePath('assets/fonts/inter-greek.woff2'), as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
  ],
})
</script>

<template>
  <div
    class="policy-charts text-14px leading-[1.4] mx-auto mb-22px mt-34px text-center gap-26px grid grid-cols-3 tabular-nums lt-desk:(my-28px gap-32px grid-cols-1 max-w-440px) desk:max-[1099px]:gap-17px"
    role="group"
    aria-label="Figure 7. Local task success rates"
  >
    <figure
      v-for="plot in policyPlots"
      :key="plot.policy"
      class="policy-plot"
      :style="{ '--scale': plot.scale, '--reference': plot.reference?.rate }"
    >
      <h4 class="text-17px leading-[1.35] tracking-[-.028em] font-630 mb-10px">
        {{ plot.policy }}<sub
          v-if="plot.subscript"
          class="text-[.7em] align-sub static"
        >{{ plot.subscript }}</sub> · {{ plot.task }}
      </h4>
      <a
        v-if="plot.reference"
        class="reference font-600 mx-auto underline-offset-4px flex gap-7px w-max items-center hover:underline"
        :href="plot.reference.url"
        target="_blank"
        rel="noopener"
      >Official RoboDojo SR ({{ plot.reference.rate }}%)</a>
      <div
        v-else
        class="act-key text-body flex gap-15px items-center justify-center"
        aria-hidden="true"
      >
        <span
          v-for="name in plot.legend"
          :key="name"
          class="flex gap-7px items-center"
        >{{ name }}</span>
      </div>
      <div class="plot">
        <div
          class="ticks text-muted flex flex-col inset-0 justify-between absolute"
          aria-hidden="true"
        >
          <span
            v-for="tick in 6"
            :key="tick"
          >{{ (6 - tick) * plot.scale / 5 }}%</span>
        </div>
        <div class="bars">
          <div
            v-for="(group, groupIndex) in plot.groups"
            :key="group.label"
            class="bar-group"
            :class="{ paired: plot.legend }"
          >
            <span class="group-label">{{ group.label }}</span>
            <div
              v-for="(rate, index) in group.rates"
              :key="index"
              class="bar"
              :class="{ control: plot.legend ? index === 0 : groupIndex === 0 }"
              :style="{ '--rate': rate }"
            >
              <b><span
                v-if="plot.legend"
                class="sr-only"
              >{{ plot.legend[index] }} </span>{{ rate }}%</b>
            </div>
          </div>
        </div>
      </div>
      <figcaption class="text-muted">
        {{ plot.caption }}
      </figcaption>
    </figure>
  </div>
</template>

<style scoped>
.policy-plot {
  --mix: #0a61a9;
  --control: #8594a3;
  --official: #b94609;
  --axis: 37px;
  --label-size: 13px;
}

.reference {
  color: var(--official);
}

.reference::before {
  content: '';
  width: 29px;
  border-top: 2px dashed;
}

.act-key span::before {
  content: '';
  width: 10px;
  height: 10px;
  background: var(--mix);
}

.act-key span:first-child::before,
.control {
  background: var(--control);
}

.plot {
  position: relative;
  margin: 30px 0 0 var(--axis);
  height: 208px;
}

.ticks span {
  height: 0;
  line-height: 0;
  text-align: right;
  position: relative;
  right: calc(100% + 7px);
  font-size: var(--label-size);
}

.ticks span::after {
  content: '';
  position: absolute;
  top: 0;
  left: calc(100% + 7px);
  width: 100%;
  border-top: 1px solid #dce2e8;
}

.ticks span:last-child::after {
  border-color: #aebac4;
}

.bars, .bar-group {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 100%;
}

.bar-group {
  flex: 1;
  position: relative;
}

.bar {
  position: relative;
  width: 60%;
  height: calc(100% * var(--rate) / var(--scale));
  min-height: 2px;
  border-radius: 3px 3px 0 0;
}

.bar:not(.control) {
  background: var(--mix);
}

.paired .bar {
  width: 30%;
}

.bar b, .group-label {
  position: absolute;
  white-space: nowrap;
  left: 50%;
  transform: translateX(-50%);
}

.bar b {
  bottom: calc(100% + 3px);
  line-height: 1.25;
  font-weight: 660;
  color: var(--mix);
  background: white;
  padding: 0 2px;
}

.control b {
  color: #4b5e70;
}

.group-label {
  top: calc(100% + 8px);
  font-size: var(--label-size);
}

.reference + .plot::after {
  content: '';
  position: absolute;
  pointer-events: none;
  inset-inline: 0;
  bottom: calc(100% * var(--reference) / var(--scale));
  transform: translateY(50%);
  border-top: 2px dashed var(--official);
  box-shadow: 0 0 0 1px #fffe;
  background: white;
}

figcaption {
  margin: 34px 0 0 var(--axis);
  font-size: var(--label-size);
}

@media (901px <= width < 1100px), (width < 371px) {
  .policy-charts {
    font-size: 13px;
  }

  .policy-plot {
    --axis: 32px;
    --label-size: 12px;
  }

  .policy-plot h4 {
    font-size: 16px;
  }
}

@media (width < 901px) {
  .plot {
    height: 183px;
  }
}
</style>
