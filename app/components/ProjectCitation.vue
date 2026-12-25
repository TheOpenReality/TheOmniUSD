<script setup lang="ts">
import { onUnmounted, ref, useTemplateRef } from 'vue'
import { citation } from '#shared/project'

const text = useTemplateRef('text')
const label = ref('Copy')
let reset: ReturnType<typeof setTimeout>

async function copy() {
  try {
    await navigator.clipboard.writeText(citation)
    label.value = 'Copied'
  }
  catch {
    // Keep the full citation selected when clipboard access is unavailable.
    const selection = window.getSelection()
    if (!selection || !text.value) return
    selection.selectAllChildren(text.value)
    label.value = 'Selected'
    try {
      if (document.execCommand('copy')) {
        label.value = 'Copied'
        selection.removeAllRanges()
      }
    }
    catch {
      // The user can still copy the selection manually.
    }
  }
  clearTimeout(reset)
  reset = setTimeout(() => {
    label.value = 'Copy'
  }, 2000)
}
onUnmounted(() => clearTimeout(reset))
</script>

<template>
  <section
    id="bibtex"
    class="prose report-section"
  >
    <h2 class="section-title">
      BibTeX
    </h2>
    <div class="bibbox p-22px rounded-6px bg-[#f4f6f8] relative lt-article:p-15px">
      <button
        id="copy"
        class="text-14px text-link px-11px py-4px border border-[#cdd7e1] rounded-4px bg-white cursor-pointer right-13px top-11px absolute lt-article:(mb-6px ml-auto block static)"
        aria-live="polite"
        @click="copy"
      >
        {{ label }}
      </button>
      <pre
        ref="text"
        class="text-14px leading-[1.65] font-mono whitespace-pre-wrap [overflow-wrap:anywhere] lt-article:text-12px"
      >{{ citation }}</pre>
    </div>
  </section>
</template>
