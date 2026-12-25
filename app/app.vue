<script setup lang="ts">
import { Body, NuxtPage, NuxtRouteAnnouncer, VitePwaManifest } from '#components'
</script>

<template>
  <Body class="site-body" />
  <VitePwaManifest />
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
