<script setup lang="ts">
import type { Cohort, Course } from '../../generated/courses-api'
import { categoryListOptions } from '@domains/categories/api/queries'
import { cohortListOptions } from '@domains/cohorts/api/queries'
import { useQuery } from '@tanstack/vue-query'
import { UiBadge, UiIcon, UiLevel } from '@ui-kit'
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { lessonListOptions } from '../lessons/api/queries'
import { toLessonLinks } from '../lessons/model/lesson'
import { courseDetailOptions } from './api/queries'
import { courseLevelLabels } from './model/level'
import { CourseCohorts, CourseProgram } from './ui'

const route = useRoute()
const courseId = computed(() => route.params.courseId as string)

const { data: course } = useQuery(courseDetailOptions(courseId))
const { data: categories } = useQuery(categoryListOptions())
const { data: cohorts } = useQuery({
  ...cohortListOptions(courseId, true),
  enabled: () => course.value !== undefined,
})

const selectedCohort = ref<Cohort>()

const { data: lessonSummaries } = useQuery(lessonListOptions(() => selectedCohort.value?.id))

const categoryName = computed(() => {
  const category = categories.value?.find(category => category.id === course.value?.category_id)

  return category?.name
})

const lessons = computed(() => {
  const cohortId = selectedCohort.value?.id

  if (!cohortId) {
    return
  }

  const summaries = lessonSummaries.value

  if (!summaries) {
    return
  }

  return toLessonLinks(summaries, courseId.value)
})

const lessonPlural = new Intl.PluralRules('ru')

const lessonCountLabel = computed(() => {
  const count = lessons.value?.length ?? 0
  const form = lessonPlural.select(count)

  if (form === 'one') {
    return `${count} урок`
  }

  if (form === 'few') {
    return `${count} урока`
  }

  return `${count} уроков`
})

watch(courseId, () => {
  selectedCohort.value = undefined
})
</script>

<template>
  <main
    v-if="course"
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
          <template v-if="categoryName">
            <p :class="$style.category">
              {{ categoryName }}
            </p>
            <UiIcon
              name="chevronRight"
              :size="12"
            />
          </template>
          <p :class="$style.breadcrumbTitle">
            {{ course.title }}
          </p>
        </nav>

        <p :class="$style.title">
          {{ course.title }}
        </p>
        <p :class="$style.description">
          {{ course.description }}
        </p>

        <div :class="$style.statistics">
          <UiBadge
            v-if="lessons"
            :label="lessonCountLabel"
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
          <UiLevel :value="courseLevelLabels[course.level] as Course['level']" />
        </div>
      </div>

      <CourseProgram
        v-if="selectedCohort"
        :lessons="lessons"
      />
    </div>

    <CourseCohorts
      v-model="selectedCohort"
      :cohorts="cohorts ?? []"
    />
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
