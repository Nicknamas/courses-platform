<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import type { Course, EnrollmentsControllerCreateData, EnrollmentsControllerCreateResponse, Options } from '../../generated/courses-api'
import { useCurrentUserId } from '@core/auth/useCurrentUserId'
import { categoryListOptions } from '@domains/categories/api/queries'
import { cohortKeys } from '@domains/cohorts/api/keys'
import { cohortListOptions } from '@domains/cohorts/api/queries'
import { enrollmentKeys } from '@domains/enrollments/api/keys'
import { enrollmentListOptions } from '@domains/enrollments/api/queries'
import { useMutation, useQuery, useQueryClient } from '@tanstack/vue-query'
import { UiBadge, UiButton, UiIcon, UiLevel } from '@ui-kit'
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { enrollmentsControllerCreateMutation } from '../../generated/courses-api/@tanstack/vue-query.gen'
import { lessonListOptions } from '../lessons/api/queries'
import { toLessonLinks } from '../lessons/model/lesson'
import { courseDetailOptions } from './api/queries'
import { courseLevelLabels } from './model/level'
import { CourseCohorts, CourseProgram } from './ui'

const route = useRoute()
const router = useRouter()
const queryClient = useQueryClient()
const userId = useCurrentUserId()
const courseId = computed(() => route.params.courseId as string)

const { data: course } = useQuery(courseDetailOptions(courseId))
const { data: categories } = useQuery(categoryListOptions())
const { data: cohorts } = useQuery({
  ...cohortListOptions(courseId, true),
  enabled: () => course.value !== undefined,
})

const { data: enrollments } = useQuery(enrollmentListOptions(userId))

const selectedCohortId = ref<string>()
const selectedCohort = computed(() => cohorts.value?.find(cohort => cohort.id === selectedCohortId.value))

const { data: lessonSummaries } = useQuery(lessonListOptions(() => selectedCohort.value?.id))

interface EnrollmentAttempt extends Options<EnrollmentsControllerCreateData> {
  courseId: string
  firstLesson: RouteLocationRaw
}

const { mutate: enroll } = useMutation<EnrollmentsControllerCreateResponse, Error, EnrollmentAttempt>({
  ...enrollmentsControllerCreateMutation(),
  onSuccess: (_, { firstLesson }) => router.push(firstLesson),
  onSettled: (_, __, { courseId, body }) => {
    Promise.all([
      queryClient.invalidateQueries({
        queryKey: cohortKeys.forCourse(courseId),
      }),
      queryClient.invalidateQueries({
        queryKey: enrollmentKeys.list(body.userId),
      }),
    ])
  },
})

const categoryName = computed(() => {
  const category = categories.value?.find(category => category.id === course.value?.category_id)

  return category?.name
})

const lessons = computed(() => {
  if (!selectedCohort.value) {
    return
  }

  const summaries = lessonSummaries.value

  if (!summaries) {
    return
  }

  return toLessonLinks(summaries, courseId.value)
})

const firstLesson = computed(() => lessons.value?.[0])

const isCohortFull = computed(() => {
  const cohort = selectedCohort.value

  if (!cohort) {
    return
  }

  return cohort.enrolled >= cohort.capacity
})

const isAlreadyEnrolled = computed(() => (
  enrollments.value?.some(enrollment => enrollment.cohort_id === selectedCohortId.value)
))

const canEnroll = computed(() => {
  if (!firstLesson.value) {
    return
  }

  return !isAlreadyEnrolled.value && !isCohortFull.value
})

const enrollmentLabel = computed(() => {
  if (isAlreadyEnrolled.value) {
    return 'Вы уже записаны'
  }

  if (isCohortFull.value) {
    return 'Мест нет'
  }

  return 'Записаться на поток'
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

function enrollInCohort() {
  const cohort = selectedCohort.value
  const lesson = firstLesson.value

  if (!userId || !cohort || !lesson || !canEnroll.value) {
    return
  }

  enroll({
    body: {
      cohort_id: cohort.id,
      userId,
    },
    courseId: courseId.value,
    firstLesson: lesson.to,
  })
}

watch(courseId, () => {
  selectedCohortId.value = undefined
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
      v-model="selectedCohortId"
      :cohorts="cohorts ?? []"
    >
      <template v-if="selectedCohort && userId">
        <UiButton
          :label="enrollmentLabel"
          :disabled="!canEnroll"
          @click="enrollInCohort"
        />
      </template>
    </CourseCohorts>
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
