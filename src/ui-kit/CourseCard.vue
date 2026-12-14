<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { Course } from '../generated/courses-api'
import { RouterLink } from 'vue-router'
import UiLevel from './Level.vue'

interface Props {
  title: string
  description: string
  category?: string
  level: Course['level']
  to: RouteLocationRaw
}

const { title, description, category, level, to } = defineProps<Props>()
</script>

<template>
  <article :class="$style.card">
    <div :class="$style.cover">
      <div
        :class="$style.dots"
      >
        <span :class="$style.dot" />
        <span :class="$style.dot" />
        <span :class="$style.dot" />
      </div>
      <p
        v-if="category"
        :class="$style.category"
      >
        {{ category }}
      </p>
    </div>
    <div :class="$style.body">
      <RouterLink
        :to="to"
        :class="$style.titleLink"
      >
        {{ title }}
      </RouterLink>
      <p :class="$style.description">
        {{ description }}
      </p>
      <div>
        <UiLevel :value="level" />
      </div>
    </div>
  </article>
</template>

<style module>
.card {
  min-width: 0;
  padding: 8px;
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.cover {
  display: grid;
  height: 160px;
  align-content: space-between;
  padding: 16px;
  border-radius: 16px;
  color: var(--color-code-text);
  background: var(--color-code-bg);
}

.dots {
  display: flex;
  gap: 6px;
}

.dots .dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-danger);
}

.dots .dot:nth-child(2) {
  background: var(--color-accent);
}

.dots .dot:nth-child(3) {
  background: var(--color-success);
}

.cover .category {
  overflow: hidden;
  margin: 0;
  font: var(--mono-font);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.body {
  display: grid;
  gap: 12px;
  padding: 16px 8px;
}

.body .titleLink {
  color: var(--color-text);
  font: var(--heading-three-font);
  overflow-wrap: anywhere;
}

.body .titleLink:hover {
  color: var(--color-accent-deep);
}

.body .titleLink:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
  border-radius: 4px;
}

.body .description {
  display: -webkit-box;
  overflow: hidden;
  margin: 0;
  color: var(--color-body);
  font: var(--meta-font);
  overflow-wrap: anywhere;
}
</style>
