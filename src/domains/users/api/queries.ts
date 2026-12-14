import { queryOptions, skipToken } from '@tanstack/vue-query'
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

export function usersCurrentOptions(userId: string | undefined) {
  return queryOptions({
    queryKey: usersKeys.current(userId),
    queryFn: userId === undefined
      ? skipToken
      : async () => {
        const { data } = await usersControllerFindOne({ path: { userId } })
        return data
      },
    staleTime: DEFAULT_STALE_TIME,
  })
}
