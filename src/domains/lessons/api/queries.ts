import type { EntityId } from '@core/entityId'
import { queryOptions } from '@tanstack/vue-query'
import { toValue } from 'vue'
import { lessonsControllerFindAll, lessonsControllerFindOne } from '../../../generated/courses-api'
import { lessonKeys } from './keys'

export function lessonListOptions(cohortId: EntityId<string | undefined>) {
  return queryOptions({
    queryKey: lessonKeys.list(cohortId),
    enabled: () => toValue(cohortId) !== undefined,
    queryFn: async () => {
      const { data } = await lessonsControllerFindAll({
        query: {
          cohortId: toValue(cohortId),
        },
      })
      return data
    },
  })
}

export function lessonContentOptions(lessonId: EntityId<string | undefined>) {
  return queryOptions({
    queryKey: lessonKeys.content(lessonId),
    enabled: () => Boolean(toValue(lessonId)),
    queryFn: async () => {
      const { data } = await lessonsControllerFindOne({
        path: {
          id: toValue(lessonId)!,
        },
      })
      return data
    },
  })
}
