import type { EntityId } from '@core/entityId'

export const usersKeys = {
  all: ['users'] as const,
  lists: () => [...usersKeys.all, 'list'] as const,
  current: (userId: EntityId<string | undefined>) => [...usersKeys.all, 'current', userId] as const,
}
