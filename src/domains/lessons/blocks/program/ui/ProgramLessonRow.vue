<script setup lang="ts">
import type { LessonLink } from '../../../model/lesson'
import { UiIcon } from '@ui-kit'
import { RouterLink } from 'vue-router'

const { lesson, selected } = defineProps<{
  lesson: LessonLink
  selected: boolean
}>()
</script>

<template>
  <RouterLink
    :to="lesson.to"
    :class="[$style.lesson, selected && $style.selected]"
  >
    <span :class="$style.icon">
      <UiIcon
        name="play"
        :size="16"
      />
    </span>
    <div :class="$style.lessonDetails">
      <p :class="$style.lessonTitle">
        <span :class="$style.number">{{ lesson.number }}</span>
        {{ lesson.title }}
      </p>
      <p :class="$style.description">
        День {{ lesson.day }}
      </p>
    </div>
  </RouterLink>
</template>

<style module>
.lesson {
  display: flex;
  min-height: 62px;
  align-items: center;
  gap: 12px;
  padding: 8px 11px;
  border: 1px solid transparent;
  border-radius: 14px;
}

.lesson:hover:not(.selected) {
  background: var(--color-page);
}

.lesson:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.selected {
  border-color: var(--color-accent);
  background: var(--color-accent-light);
}

.icon {
  display: grid;
  flex: 0 0 32px;
  height: 32px;
  place-items: center;
  border-radius: 50%;
  color: var(--color-accent-deep);
  background: var(--color-accent-light);
}

.lessonDetails {
  min-width: 0;
}

.lessonTitle {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 0;
  font: var(--label-font);
}

.number {
  color: var(--color-muted);
  font: var(--mono-small-font);
}

.description {
  margin: 2px 0 0;
  color: var(--color-body);
  font: var(--meta-font);
}
</style>
