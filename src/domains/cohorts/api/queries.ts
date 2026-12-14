import type { EntityId } from '@core/entityId'
import { queryOptions } from '@tanstack/vue-query'
import { toValue } from 'vue'
import { cohortsControllerFindAll } from '../../../generated/courses-api'
import { cohortKeys } from './keys'

export function cohortListOptions(courseId: EntityId, isPublished?: boolean) {
  return queryOptions({
    queryKey: cohortKeys.list(courseId, isPublished),
    queryFn: async () => {
      const { data } = await cohortsControllerFindAll({
        query: {
          courseId: toValue(courseId),
          isPublished,
        },
      })
      return data
    },
  })
}
