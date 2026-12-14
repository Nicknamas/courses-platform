<script setup lang="ts">
import type { LessonLink } from '../../model/lesson'
import { MarkdownContent } from './ui'

const { courseId, lesson, markdown } = defineProps<{
  courseId: string
  lesson: LessonLink
  markdown?: string
}>()
</script>

<template>
  <article :class="$style.article">
    <p :class="$style.path">
      ~/my-courses/{{ courseId }}/lesson-{{ lesson.number }}
    </p>

    <header :class="$style.heading">
      <p :class="$style.eyebrow">
        Урок {{ lesson.number }}
      </p>
      <h1 :class="$style.title">
        {{ lesson.title }}
      </h1>
    </header>
    <MarkdownContent
      v-if="markdown !== undefined"
      :source="markdown"
    />
  </article>
</template>

<style module>
.article {
  display: grid;
  width: 760px;
  gap: 28px;
  margin: 0 auto;
  padding: 40px 0 48px;
}

.path {
  margin: 0;
  color: var(--color-muted);
  font: var(--mono-small-font);
  overflow-wrap: anywhere;
}

.heading {
  display: grid;
  gap: 14px;
}

.eyebrow {
  margin: 0;
  color: var(--color-accent-deep);
  font: var(--mono-small-font);
  text-transform: uppercase;
}

.title {
  margin: 0;
  font: var(--display-font);
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.note {
  margin: 0;
  font: var(--body-font);
  letter-spacing: 0.15px;
  overflow-wrap: anywhere;
}
</style>
