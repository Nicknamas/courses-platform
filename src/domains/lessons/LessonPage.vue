<script setup lang="ts">
import { LessonContent, LessonNavigation, LessonProgram } from './blocks'
import { useLessonPage } from './model/useLessonPage'

defineProps<{
  courseId: string
  lessonId: string
}>()

const {
  courseTitle,
  cohort,
  lessons,
  current,
  previous,
  next,
  markdown,
} = useLessonPage()
</script>

<template>
  <div
    v-if="courseTitle !== undefined && cohort && current"
    :class="$style.page"
  >
    <LessonProgram
      :course-title="courseTitle"
      :cohort-number="cohort.number"
      :lessons="lessons"
      :current-id="current.id"
    />

    <div :class="$style.workspace">
      <main :class="$style.scrollArea">
        <LessonContent
          :course-id="courseId"
          :lesson="current"
          :markdown="markdown"
        />
      </main>

      <LessonNavigation
        :previous="previous"
        :next="next"
      />
    </div>
  </div>
</template>

<style module>
.page {
  display: grid;
  height: 100%;
  min-height: 0;
  grid-template-columns: 344px minmax(0, 1fr);
  background: var(--color-page);
}

.workspace {
  display: grid;
  min-width: 0;
  min-height: 0;
  grid-template-rows: minmax(0, 1fr) auto;
}

.scrollArea {
  min-width: 0;
  overflow: auto;
}

.scrollArea:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: -2px;
}

.title {
  margin: 0;
  font: var(--display-font);
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}

.message {
  display: grid;
  width: 760px;
  justify-items: start;
  gap: 20px;
  margin: 0 auto;
  padding: 40px 0;
}
</style>
