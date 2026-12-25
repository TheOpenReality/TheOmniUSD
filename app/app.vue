<script setup lang="ts">
import { useHead } from '#app'
import { NuxtPage, VitePwaManifest } from '#components'

useHead({ bodyAttrs: { class: 'site-body' } })
</script>

<template>
  <VitePwaManifest />
  <NuxtPage />
</template>
