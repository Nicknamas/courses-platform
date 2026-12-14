<script setup lang="ts">
import type { LessonLink } from '../../model/lesson'
import { ProgramLessonRow } from './ui'

const { courseTitle, cohortNumber, lessons, currentId } = defineProps<{
  courseTitle: string
  cohortNumber: number
  lessons: LessonLink[]
  currentId: string
}>()
</script>

<template>
  <aside :class="$style.sidebar">
    <div :class="$style.overview">
      <p :class="$style.courseTitle">
        {{ courseTitle }}
      </p>
      <p :class="$style.cohort">
        Поток #{{ cohortNumber }}
      </p>
    </div>

    <nav
      :class="$style.program"
    >
      <p :class="$style.heading">
        Программа
      </p>
      <ol :class="$style.list">
        <li
          v-for="lesson in lessons"
          :key="lesson.id"
        >
          <ProgramLessonRow
            :lesson="lesson"
            :selected="lesson.id === currentId"
          />
        </li>
      </ol>
    </nav>
  </aside>
</template>

<style module>
.sidebar {
  display: grid;
  min-height: 0;
  grid-template-rows: auto minmax(0, 1fr);
  border-right: 1px solid var(--color-border);
  background: var(--color-surface);
}

.overview {
  padding: 24px 24px 20px;
  border-bottom: 1px solid var(--color-border);
}

.courseTitle {
  margin: 0;
  font: var(--heading-three-font);
}

.cohort {
  margin: 4px 0 0;
  color: var(--color-muted);
  font: var(--mono-small-font);
}

.program {
  overflow: auto;
  padding: 16px 20px;
  scrollbar-width: none;
}

.heading {
  margin: 0 0 8px;
  color: var(--color-muted);
  font: var(--label-small-font);
  text-transform: uppercase;
}

.list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.program:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}
</style>
