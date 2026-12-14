import { queryOptions } from '@tanstack/vue-query'
import { categoriesControllerFindAll } from '../../../generated/courses-api'
import { categoryKeys } from './keys'

export function categoryListOptions() {
  return queryOptions({
    queryKey: categoryKeys.list(),
    queryFn: async () => {
      const { data } = await categoriesControllerFindAll()
      return data
    },
  })
}
