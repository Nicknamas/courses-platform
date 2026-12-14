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
  const sortedLessons = lessons.slice().sort((a, b) => {
    const dayDifference = a.day - b.day
    return dayDifference || a.id.localeCompare(b.id)
  })

  const links: LessonLink[] = []

  for (const { id, title, day } of sortedLessons) {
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
