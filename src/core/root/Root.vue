<script lang="ts" setup>
import Header from '@core/header'
import { computed, useTemplateRef, watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'

const route = useRoute()
const contentElement = useTemplateRef<HTMLDivElement>('contentElement')
const isLessonLayout = computed(() => route.name === 'lesson')

watch(() => route.fullPath, () => {
  contentElement.value?.scrollTo({ top: 0, left: 0 })
}, { flush: 'post' })
</script>

<template>
  <div :class="[$style.root, isLessonLayout && $style.lessonLayout]">
    <Header />
    <div
      ref="contentElement"
      :class="[$style.content, isLessonLayout && $style.lessonContent]"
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

.lessonLayout {
  grid-template-columns: minmax(1280px, 1fr);
  overflow-x: auto;
}

.content {
  overflow: auto;
}

.lessonContent {
  overflow: hidden;
}
</style>
