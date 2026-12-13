import { queryOptions } from '@tanstack/vue-query'
import { usersControllerFindAll, usersControllerFindCurrent } from '../../../generated/courses-api'
import { usersKeys } from './key'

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

export function usersCurrentOptions(userId: string | undefined) {
  return queryOptions({
    queryKey: usersKeys.current(userId),
    queryFn: async () => {
      const { data } = await usersControllerFindCurrent()
      return data
    },
    enabled: Boolean(userId),
    staleTime: DEFAULT_STALE_TIME,
  })
}
