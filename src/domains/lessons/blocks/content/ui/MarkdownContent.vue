<script setup lang="ts">
import { computed } from 'vue'
import { markdown } from '../../../shared/markdown'
import 'github-markdown-css/github-markdown-light.css'

const { source } = defineProps<{ source: string }>()
const rendered = computed(() => markdown.render(source))
</script>

<template>
  <div
    class="markdown-body"
    v-html="rendered"
  />
</template>

<style scoped>
.markdown-body {
  min-width: 0;
  color: var(--color-text);
  background: transparent;
  font: var(--body-font);
  overflow-wrap: anywhere;
}

.markdown-body :deep(pre.shiki) {
  color: var(--color-code-text);
  background: var(--color-code-bg);
}
</style>
