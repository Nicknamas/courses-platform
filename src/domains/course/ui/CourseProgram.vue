<script setup lang="ts">
import type { LessonLink } from '../../lessons/model/lesson'
import { UiBadge, UiIcon } from '@ui-kit'
import { RouterLink } from 'vue-router'

interface Props {
  lessons?: LessonLink[]
}

const { lessons } = defineProps<Props>()
</script>

<template>
  <section :class="$style.program">
    <p :class="$style.title">
      Программа курса
    </p>
    <p
      v-if="!lessons?.length"
      :class="$style.description"
    >
      В этом потоке пока нет уроков.
    </p>
    <div v-else>
      <div
        v-for="lesson in lessons"
        :key="lesson.id"
        :class="$style.lesson"
      >
        <p :class="$style.number">
          {{ lesson.number }}
        </p>

        <div :class="$style.lessonDetails">
          <RouterLink
            :class="$style.lessonTitle"
            :to="lesson.to"
          >
            {{ lesson.title }}
          </RouterLink>
        </div>

        <div :class="$style.schedule">
          <UiBadge
            :label="lesson.day === 1 ? 'День старта' : `День ${lesson.day}`"
            tone="info"
          >
            <template #leading>
              <UiIcon
                name="calendar"
                :size="14"
              />
            </template>
          </UiBadge>
        </div>
      </div>
    </div>
  </section>
</template>

<style module>
.program {
  padding: 24px;
  border-radius: 24px;
  background: var(--color-surface);
}

.program .title {
  margin: 0;
  font: var(--heading-two-font);
}

.program .description {
  margin: 8px 0 16px;
  color: var(--color-muted);
  font: var(--meta-font);
}

.lesson {
  display: flex;
  min-height: 68px;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
}

.lesson .number {
  display: flex;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  margin: 0;
  border-radius: 50%;
  color: var(--color-muted);
  background: var(--color-page);
  font: var(--mono-small-font);
}

.lessonDetails {
  min-width: 0;
  flex-grow: 1;
}

.lessonDetails .lessonTitle {
  color: var(--color-text);
  font: var(--label-font);
  text-decoration: underline;
  text-underline-offset: 3px;
  overflow-wrap: anywhere;
}

.lessonDetails .lessonTitle:hover {
  color: var(--color-accent-deep);
}

.lessonDetails .lessonTitle:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
  border-radius: 4px;
}

.schedule {
  flex-shrink: 0;
}
</style>
