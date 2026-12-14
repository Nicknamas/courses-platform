import type { EntityId } from '@core/entityId'

export const courseKeys = {
  all: ['courses'] as const,
  detail: (id: EntityId) => [...courseKeys.all, 'detail', id] as const,
  publishedList: () => [...courseKeys.all, 'published-list'] as const,
}
