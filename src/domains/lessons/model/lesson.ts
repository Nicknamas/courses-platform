import type { RouteLocationRaw } from 'vue-router'
import type { LessonSummary } from '../../../generated/courses-api/types.gen'

export interface LessonLink {
  id: string
  title: string
  day: number
  number: string
  to: RouteLocationRaw
}

export function toLessonLinks(lessons: LessonSummary[], courseId: string, cohortId: string): LessonLink[] {
  const links: LessonLink[] = []

  for (const { id, title, day } of lessons) {
    const number = String(links.length + 1).padStart(2, '0')

    links.push({
      id,
      title,
      day,
      number,
      to: {
        name: 'lesson',
        params: { courseId, lessonId: id },
        query: { cohortId },
      },
    })
  }

  return links
}
