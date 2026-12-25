<script setup lang="ts">
import { useHead } from '#app'
import { NuxtLink } from '#components'
import { appName } from '#shared/project'

useHead({ title: `Page not found · ${appName}`, meta: [{ name: 'robots', content: 'noindex' }] })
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
