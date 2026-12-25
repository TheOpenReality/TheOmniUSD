<script setup lang="ts">
import { useSeoMeta } from '#app'
import { NuxtLink } from '#components'
import { appName } from '#shared/project'

useSeoMeta({ title: `Page not found · ${appName}`, robots: 'noindex' })
</script>

<template>
  <main class="py-20 text-center">
    <h1 class="section-title">
      Page not found
    </h1>
    <NuxtLink
      class="site-link"
      to="/"
    >
      Back to {{ appName }}
    </NuxtLink>
  </main>
</template>
