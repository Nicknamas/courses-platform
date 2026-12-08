<script setup lang="ts">
import { UiBadge, UiIcon, UiLevel, UiTechTag } from '@ui-kit'
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { courseCategories, demoCourses } from '../catalog/model/courses'
import { demoCourseDetails } from './model/courseDetails'
import CourseEnrollment from './ui/CourseEnrollment.vue'
import CourseProgram from './ui/CourseProgram.vue'

interface Props {
  courseId: string
}

const { courseId } = defineProps<Props>()

const course = computed(() => {
  return demoCourses.find(course => course.id === courseId)
})

const courseDetails = computed(() => {
  return demoCourseDetails[courseId]
})

const categoryName = computed(() => {
  return courseCategories.find(category => category.id === course.value?.category)?.label
})

const assignmentCount = computed(() => {
  let count = 0

  for (const lesson of courseDetails.value?.lessons ?? []) {
    if (lesson.assignmentDays) {
      count += 1
    }
  }

  return count
})

const assignmentLabel = computed(() => {
  const count = assignmentCount.value
  const lastTwoDigits = count % 100
  const lastDigit = count % 10

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return `${count} заданий`
  }

  if (lastDigit === 1) {
    return `${count} задание`
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return `${count} задания`
  }

  return `${count} заданий`
})

function handleEnroll() {}
</script>

<template>
  <main
    v-if="course && courseDetails"
    :class="$style.page"
  >
    <div :class="$style.content">
      <div :class="$style.introduction">
        <nav :class="$style.breadcrumbs">
          <RouterLink
            :to="{ name: 'catalog' }"
            :class="$style.catalogLink"
          >
            Каталог
          </RouterLink>
          <UiIcon
            name="chevronRight"
            :size="12"
          />
          <p :class="$style.category">
            {{ categoryName }}
          </p>
          <UiIcon
            name="chevronRight"
            :size="12"
          />
          <p :class="$style.breadcrumbTitle">
            {{ course.title }}
          </p>
        </nav>

        <div :class="$style.tags">
          <UiTechTag
            v-for="tag in course.tags"
            :key="tag"
            :label="tag"
          />
        </div>

        <p :class="$style.title">
          {{ course.title }}
        </p>
        <p :class="$style.description">
          {{ courseDetails.description }}
        </p>

        <div :class="$style.statistics">
          <UiBadge
            :label="`${courseDetails.lessons.length} уроков`"
            tone="neutral"
            :class="$style.statistic"
          >
            <template #leading>
              <UiIcon
                name="book"
                :size="14"
              />
            </template>
          </UiBadge>
          <UiBadge
            :label="assignmentLabel"
            tone="neutral"
            :class="$style.statistic"
          >
            <template #leading>
              <UiIcon
                name="file"
                :size="14"
              />
            </template>
          </UiBadge>
          <UiLevel :value="course.level" />
        </div>
      </div>

      <CourseProgram :lessons="courseDetails.lessons" />
    </div>

    <CourseEnrollment
      :key="course.id"
      :cohorts="courseDetails.cohorts"
      @enroll="handleEnroll"
    />
  </main>

  <main
    v-else
    :class="$style.notFound"
  >
    <p :class="$style.notFoundTitle">
      Курс не найден
    </p>
    <RouterLink
      :to="{ name: 'catalog' }"
      :class="$style.catalogLink"
    >
      Вернуться в каталог
    </RouterLink>
  </main>
</template>

<style module>
.page {
  display: grid;
  width: 1280px;
  grid-template-columns: minmax(0, 848px) 384px;
  align-items: start;
  gap: 48px;
  margin: 0 auto;
  padding: 32px 0 72px;
}

.content {
  display: grid;
  min-width: 0;
  gap: 40px;
}

.introduction {
  display: grid;
  gap: 20px;
}

.breadcrumbs {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--color-body);
  font: var(--caption-font);
}

.breadcrumbs .category,
.breadcrumbs .breadcrumbTitle {
  margin: 0;
}

.breadcrumbs .breadcrumbTitle {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.catalogLink:hover {
  color: var(--color-accent-deep);
}

.catalogLink:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
  border-radius: 4px;
}

.tags,
.statistics {
  display: flex;
  align-items: center;
  gap: 8px;
}

.introduction .title {
  margin: 0;
  font: var(--display-font);
}

.introduction .description {
  margin: 0;
  color: var(--color-body);
  font: var(--body-font);
}

.statistics .statistic {
  color: var(--color-text);
  background: var(--color-surface);
}

.notFound {
  display: grid;
  width: 1280px;
  justify-items: start;
  gap: 20px;
  margin: 0 auto;
  padding: 64px 0;
}

.notFound .notFoundTitle {
  margin: 0;
  font: var(--heading-one-font);
}
</style>
