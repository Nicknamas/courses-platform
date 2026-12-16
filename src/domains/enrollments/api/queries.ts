import { queryOptions, skipToken } from '@tanstack/vue-query'
import { enrollmentsControllerFindAll } from '../../../generated/courses-api'
import { enrollmentKeys } from './keys'

export function enrollmentListOptions(userId?: string) {
  return queryOptions({
    queryKey: enrollmentKeys.list(userId),
    queryFn: userId === undefined
      ? skipToken
      : async () => {
        const { data } = await enrollmentsControllerFindAll({
          query: { userId },
        })
        return data
      },
  })
}
