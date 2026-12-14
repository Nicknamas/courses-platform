import type { EntityId } from '@core/entityId'
import { queryOptions } from '@tanstack/vue-query'
import { toValue } from 'vue'
import { coursesControllerFindAll, coursesControllerFindOne } from '../../../generated/courses-api'
import { courseKeys } from './keys'

export function courseDetailOptions(id: EntityId) {
  return queryOptions({
    queryKey: courseKeys.detail(id),
    queryFn: async () => {
      const { data } = await coursesControllerFindOne({
        path: {
          id: toValue(id),
        },
      })
      return data
    },
  })
}

export function publishedCourseListOptions() {
  return queryOptions({
    queryKey: courseKeys.publishedList(),
    queryFn: async () => {
      const { data } = await coursesControllerFindAll({
        query: { isPublished: true },
      })
      return data
    },
  })
}
