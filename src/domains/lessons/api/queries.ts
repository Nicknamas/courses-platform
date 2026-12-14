import { queryOptions, skipToken } from '@tanstack/vue-query'
import { lessonsControllerFindAll, lessonsControllerFindOne } from '../../../generated/courses-api'
import { lessonKeys } from './keys'

export function lessonListOptions(cohortId: string | undefined) {
  return queryOptions({
    queryKey: lessonKeys.list(cohortId),
    queryFn: cohortId === undefined
      ? skipToken
      : async () => {
        const { data } = await lessonsControllerFindAll({
          query: { cohortId },
        })
        return data
      },
  })
}

export function lessonContentOptions(id: string | undefined) {
  return queryOptions({
    queryKey: lessonKeys.content(id),
    queryFn: id
      ? async () => {
        const { data } = await lessonsControllerFindOne({
          path: { id },
        })
        return data
      }
      : skipToken,
  })
}
