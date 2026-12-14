import type { EntityId } from '@core/entityId'
import { queryOptions } from '@tanstack/vue-query'
import { toValue } from 'vue'
import { coursesControllerFindAll } from '../../../generated/courses-api'
import { authorCourseKeys } from './keys'

export function authorCourseListOptions(authorId: EntityId) {
  return queryOptions({
    queryKey: authorCourseKeys.list(authorId),
    queryFn: async () => {
      const id = toValue(authorId)
      const { data } = await coursesControllerFindAll()
      return data.filter(course => course.author_id === id)
    },
  })
}
