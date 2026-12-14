import { cohortListOptions } from '@domains/cohorts/api/queries'
import { courseDetailOptions } from '@domains/course/api/queries'
import { useQuery } from '@tanstack/vue-query'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { lessonContentOptions, lessonListOptions } from '../api/queries'
import { toLessonLinks } from './lesson'

export function useLessonPage() {
  const route = useRoute()

  const courseId = computed(() => route.params.courseId as string)

  const { data: course } = useQuery(courseDetailOptions(courseId))

  const cohorts = useQuery({
    ...cohortListOptions(courseId, true),
    enabled: () => course.value !== undefined,
  })

  const courseTitle = computed(() => course.value?.title)

  const lessonId = computed(() => route.params.lessonId as string)
  const requestedCohortId = computed(() => route.query.cohortId)
  const content = useQuery(lessonContentOptions(() => course.value ? lessonId.value : undefined))

  const cohort = computed(() => {
    if (!course.value) {
      return undefined
    }

    const cohortId = content.data.value?.cohort_id
    if (!cohortId || (requestedCohortId.value !== undefined && requestedCohortId.value !== cohortId)) {
      return undefined
    }

    return cohorts.data.value?.find(item => item.id === cohortId)
  })

  const lessonList = useQuery(lessonListOptions(() => cohort.value?.id))

  const lessons = computed(() => {
    const cohortId = cohort.value?.id
    if (!cohortId || !lessonList.data.value) {
      return []
    }

    return toLessonLinks(lessonList.data.value, courseId.value, cohortId)
  })

  const currentIndex = computed(() => lessons.value.findIndex(lesson => lesson.id === lessonId.value))

  const current = computed(() => lessons.value[currentIndex.value])
  const previous = computed(() => lessons.value[currentIndex.value - 1])
  const next = computed(() => current.value
    ? lessons.value[currentIndex.value + 1]
    : undefined)

  const markdown = computed(() => content.data.value?.data)

  return {
    courseTitle,
    cohort,
    lessons,
    current,
    previous,
    next,
    markdown,
  }
}
