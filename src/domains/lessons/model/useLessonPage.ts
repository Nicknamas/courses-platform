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

  const course = useQuery(() => courseDetailOptions(courseId.value))

  const publishedCourse = computed(() => {
    const data = course.data.value
    return data?.is_published && data.id === courseId.value
      ? data
      : undefined
  })

  const cohorts = useQuery(() => ({
    ...cohortListOptions(courseId.value, true),
    enabled: publishedCourse.value !== undefined,
  }))

  const courseTitle = computed(() => publishedCourse.value?.title)

  const cohort = computed(() => {
    const courseCohorts = cohorts.data.value
    if (!publishedCourse.value || !courseCohorts) {
      return undefined
    }

    const cohortId = route.query.cohortId
    if (typeof cohortId === 'string') {
      return courseCohorts.find(item => item.id === cohortId)
    }

    let latest = courseCohorts[0]
    for (const item of courseCohorts) {
      if (!latest || item.number > latest.number || (item.number === latest.number && item.id.localeCompare(latest.id) < 0)) {
        latest = item
      }
    }
    return latest
  })

  const lessonList = useQuery(() => lessonListOptions(cohort.value?.id))

  const lessons = computed(() => {
    const cohortId = cohort.value?.id
    if (!cohortId || !lessonList.data.value) {
      return []
    }

    return toLessonLinks(lessonList.data.value, courseId.value, cohortId)
  })

  const currentIndex = computed(() => lessons.value.findIndex(lesson => lesson.id === route.params.lessonId))

  const current = computed(() => lessons.value[currentIndex.value])
  const previous = computed(() => lessons.value[currentIndex.value - 1])
  const next = computed(() => lessons.value[currentIndex.value + 1])

  const content = useQuery(() => lessonContentOptions(current.value?.id))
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
