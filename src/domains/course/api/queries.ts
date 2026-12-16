import type { EntityId } from '@core/entityId'
import type { CoursesControllerFindCatalogData } from '../../../generated/courses-api'
import { queryOptions } from '@tanstack/vue-query'
import { toValue } from 'vue'
import { coursesControllerFindCatalog, coursesControllerFindOne } from '../../../generated/courses-api'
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

export function publishedCourseListOptions(query: NonNullable<CoursesControllerFindCatalogData['query']>) {
  return queryOptions({
    queryKey: [
      ...courseKeys.publishedList(),
      query,
    ],
    queryFn: async () => {
      const { data } = await coursesControllerFindCatalog({ query })
      return data
    },
  })
}
