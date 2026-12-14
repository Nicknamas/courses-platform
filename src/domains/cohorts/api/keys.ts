import type { EntityId } from '@core/entityId'

export const cohortKeys = {
  all: ['cohorts'] as const,
  forCourse: (courseId: EntityId) => [...cohortKeys.all, 'list', courseId] as const,
  list: (courseId: EntityId, isPublished?: boolean) => [...cohortKeys.forCourse(courseId), { isPublished }] as const,
}
