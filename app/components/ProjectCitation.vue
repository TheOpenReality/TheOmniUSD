<script setup lang="ts">
import { refAutoReset, TransitionPresets, useTransition } from '@vueuse/core'
import { MorphIcon } from 'morphicons/vue'
import { useTemplateRef } from 'vue'
import { useReducedMotion } from '~/composables/media'
import { citation } from '#shared/project'

const citationLines = citation.split(/(?<=\n)/).map((line) => {
  const name = line.match(/^@\w+|^ *\w+(?= *=)/)?.[0] ?? ''
  return { name, value: line.slice(name.length) }
})

const copyPath = 'M11 8h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Zm4-3V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1'
const checkPath = 'M4.5 12.5 9.5 17.5M9.5 17.5 19.5 6.5'
const text = useTemplateRef('text')
const label = refAutoReset('Copy', 2000)
const progress = useTransition(() => label.value === 'Copied' ? 1 : 0, {
  duration: 240,
  easing: TransitionPresets.linear,
  disabled: useReducedMotion(),
})

function copySelection() {
  const selection = window.getSelection()
  if (!selection || !text.value) return

  selection.selectAllChildren(text.value)
  try {
    if (!document.execCommand('copy')) return 'Selected'
    selection.removeAllRanges()
    return 'Copied'
  }
  catch {
    return 'Selected'
  }
}

async function copy() {
  try {
    await navigator.clipboard.writeText(citation)
    label.value = 'Copied'
  }
  catch {
    label.value = copySelection() ?? 'Copy'
  }
}
</script>

<template>
  <section
    id="bibtex"
    class="prose report-section"
  >
    <h2 class="section-title">
      BibTeX
    </h2>
    <div class="bibbox p-24px rounded-18px bg-surface relative lt-article:(px-16px pb-20px rounded-14px) lt-film:pt-29px">
      <button
        id="copy"
        type="button"
        aria-label="Copy BibTeX"
        class="text-[#171717] rounded-6px bg-white grid size-36px pressable [box-shadow:0_0_0_1px_#ebebeb] right-16px top-14px place-items-center absolute active:bg-[#eaeaea] hover:bg-[#f2f2f2] after:(content-empty absolute -inset-4px) lt-film:(right-12px top-10px) focus-visible:(outline-2px! outline-[#171717]!)"
        @click="copy"
      >
        <MorphIcon
          :from="copyPath"
          :to="checkPath"
          :progress
          :size="18"
        />
        <span
          class="sr-only"
          role="status"
        >{{ label }}</span>
      </button>
      <pre
        ref="text"
        class="text-[clamp(12px,1.8vw,14px)] leading-[1.65] tracking-normal font-mono whitespace-pre-wrap [overflow-wrap:anywhere]"
      ><span
        v-for="({ name, value }, index) in citationLines"
        :key="index"
        class="pl-4ch align-top w-full inline-block text-balance -indent-4ch"
      ><span
        v-if="name"
        :class="name.startsWith('@') ? 'text-[#785783]' : 'text-[#386489]'"
      >{{ name }}</span>{{ value }}</span></pre>
    </div>
  </section>
</template>
