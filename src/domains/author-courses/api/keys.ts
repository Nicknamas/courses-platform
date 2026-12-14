import type { EntityId } from '@core/entityId'

export const authorCourseKeys = {
  all: ['author-courses'] as const,
  list: (authorId: EntityId) => [...authorCourseKeys.all, 'list', authorId] as const,
}
