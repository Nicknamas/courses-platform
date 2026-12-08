<script lang="ts" setup>
import Header from '@core/header'
import { useTemplateRef, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const contentElement = useTemplateRef<HTMLDivElement>('contentElement')

const headerLinks = [
  {
    label: 'Каталог',
    to: { name: 'catalog' },
  },
]

watch(() => route.fullPath, () => {
  contentElement.value?.scrollTo({ top: 0, left: 0 })
}, { flush: 'post' })
</script>

<template>
  <div :class="$style.root">
    <Header
      :links="headerLinks"
      @login="router.push({ name: 'login' })"
      @register="router.push({ name: 'register' })"
    />

    <div
      ref="contentElement"
      :class="$style.content"
    >
      <RouterView />
    </div>
  </div>
</template>

<style module>
.root {
  display: grid;
  height: 100dvh;
  grid-template-rows: auto minmax(0, 1fr);
  overflow: hidden;
}

.content {
  overflow: auto;
}
</style>
