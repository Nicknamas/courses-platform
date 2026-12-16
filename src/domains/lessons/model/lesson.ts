import type { RouteLocationRaw } from 'vue-router'
import type { LessonSummary } from '../../../generated/courses-api/types.gen'

export interface LessonLink {
  id: string
  title: string
  day: number
  number: string
  to: RouteLocationRaw
}

export function toLessonLinks(lessons: LessonSummary[], courseId: string): LessonLink[] {
  const links: LessonLink[] = []

  const orderedLessons = lessons.slice().sort((first, second) => first.day - second.day)

  for (const { id, title, day } of orderedLessons) {
    const number = String(links.length + 1).padStart(2, '0')

    links.push({
      id,
      title,
      day,
      number,
      to: {
        name: 'lesson',
        params: { courseId, lessonId: id },
      },
    })
  }

  return links
}
