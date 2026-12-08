<script setup lang="ts">
import type { CourseLesson } from '../model/courseDetails'
import { UiBadge, UiIcon } from '@ui-kit'

interface Props {
  lessons: CourseLesson[]
}

const { lessons } = defineProps<Props>()
</script>

<template>
  <section :class="$style.program">
    <p :class="$style.title">
      Программа курса
    </p>
    <p :class="$style.description">
      Даты считаются от старта потока. Урок откроется, только когда пройден предыдущий и наступил его день.
    </p>

    <div :class="$style.lessons">
      <div
        v-for="(lesson, index) in lessons"
        :key="lesson.title"
        :class="$style.lesson"
      >
        <p :class="$style.number">
          {{ String(index + 1).padStart(2, '0') }}
        </p>

        <div :class="$style.lessonDetails">
          <p :class="$style.lessonTitle">
            {{ lesson.title }}
          </p>
          <p :class="$style.lessonDescription">
            {{ lesson.assignmentDays ? 'Теория + задание с проверкой автором' : 'Теория' }}
          </p>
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
          <UiBadge
            v-if="lesson.assignmentDays"
            :label="`${lesson.assignmentDays} ${lesson.assignmentDays === 3 ? 'дня' : 'дней'} на сдачу`"
            tone="accent"
          >
            <template #leading>
              <UiIcon
                name="clock"
                :size="14"
              />
            </template>
          </UiBadge>
          <UiIcon
            :class="$style.lock"
            name="lock"
            :size="16"
          />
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
  margin: 0;
  font: var(--label-font);
}

.lessonDetails .lessonDescription {
  margin: 4px 0 0;
  color: var(--color-body);
  font: var(--meta-font);
}

.schedule {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
}

.schedule .lock {
  color: var(--color-muted);
}
</style>
