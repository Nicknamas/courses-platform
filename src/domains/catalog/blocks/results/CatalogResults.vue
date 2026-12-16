<script setup lang="ts">
import type { Course } from '../../../../generated/courses-api/types.gen'
import { UiButton, UiCourseCard, UiIcon, UiPagination } from '@ui-kit'
import { computed } from 'vue'
import { courseLevelLabels } from '../../../course/model/level'

interface Props {
  courses: Course[]
  categoryNames: ReadonlyMap<string, string>
  resultCount: number
  page: number
  totalPages: number
}

interface Emits {
  changePage: [page: number]
  reset: []
}

const { courses, categoryNames, resultCount, page, totalPages } = defineProps<Props>()

const emit = defineEmits<Emits>()

const resultLabel = computed(() => {
  const lastTwoDigits = resultCount % 100
  const lastDigit = resultCount % 10

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return `Найдено ${resultCount} курсов`
  }

  if (lastDigit === 1) {
    return `Найден ${resultCount} курс`
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return `Найдено ${resultCount} курса`
  }

  return `Найдено ${resultCount} курсов`
})
</script>

<template>
  <div :class="$style.results">
    <p :class="$style.resultCount">
      {{ resultLabel }}
    </p>
    <div
      v-if="courses.length"
      :class="$style.grid"
    >
      <UiCourseCard
        v-for="course in courses"
        :key="course.id"
        :title="course.title"
        :description="course.description"
        :category="categoryNames.get(course.category_id)"
        :level="courseLevelLabels[course.level] as Course['level']"
        :to="{
          name: 'course',
          params: { courseId: course.id },
        }"
      />
    </div>
    <div
      v-else
      :class="$style.empty"
    >
      <UiIcon
        name="search"
        :size="32"
      />
      <p :class="$style.emptyTitle">
        Курсы не найдены
      </p>
      <p :class="$style.emptyDescription">
        Попробуйте другой запрос или сбросьте фильтры.
      </p>
      <UiButton
        label="Сбросить фильтры"
        variant="secondary"
        @click="emit('reset')"
      />
    </div>
    <UiPagination
      v-if="totalPages > 1"
      :class="$style.pagination"
      :page="page"
      :total-pages="totalPages"
      @change="emit('changePage', $event)"
    />
  </div>
</template>

<style module>
.results {
  display: grid;
  gap: 24px;
  scroll-margin-top: 24px;
}

.results .resultCount {
  margin: 0;
  font: var(--heading-three-font);
}

.grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  align-items: start;
  gap: 24px;
}

.results .pagination {
  justify-content: center;
  margin-top: 12px;
}

.empty {
  display: grid;
  min-height: 320px;
  align-content: center;
  justify-items: center;
  gap: 16px;
  padding: 40px;
  border: 1px solid var(--color-border);
  border-radius: 24px;
  color: var(--color-muted);
  background: var(--color-surface);
}

.empty .emptyTitle {
  margin: 0;
  color: var(--color-text);
  font: var(--heading-two-font);
}

.empty .emptyDescription {
  margin: 0;
  font: var(--body-small-font);
}
</style>
