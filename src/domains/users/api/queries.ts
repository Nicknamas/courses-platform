import type { EntityId } from '@core/entityId'
import { queryOptions } from '@tanstack/vue-query'
import { toValue } from 'vue'
import { usersControllerFindAll, usersControllerFindOne } from '../../../generated/courses-api'
import { usersKeys } from './keys'

const DEFAULT_STALE_TIME = 5 * 60 * 1000

export function usersListOptions() {
  return queryOptions({
    queryKey: usersKeys.lists(),
    queryFn: async () => {
      const { data } = await usersControllerFindAll()
      return data
    },
    staleTime: DEFAULT_STALE_TIME,
  })
}

export function usersCurrentOptions(userId: EntityId<string | undefined>) {
  return queryOptions({
    queryKey: usersKeys.current(userId),
    enabled: () => toValue(userId) !== undefined,
    queryFn: async () => {
      const { data } = await usersControllerFindOne({ path: { userId: toValue(userId)! } })
      return data
    },
    staleTime: DEFAULT_STALE_TIME,
  })
}
