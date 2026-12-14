import type { EntityId } from '@core/entityId'

export const lessonKeys = {
  all: ['lessons'] as const,
  list: (cohortId: EntityId<string | undefined>) => [...lessonKeys.all, 'list', cohortId] as const,
  content: (id: EntityId<string | undefined>) => [...lessonKeys.all, 'content', id] as const,
}
