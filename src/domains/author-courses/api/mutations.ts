import type { QueryClient } from '@tanstack/vue-query'
import type { CreateCourseDto, CreateLessonDto } from '../../../generated/courses-api'
import { cohortKeys } from '@domains/cohorts/api/keys'
import { courseKeys } from '@domains/course/api/keys'
import { lessonKeys } from '@domains/lessons/api/keys'
import { useMutation, useQueryClient } from '@tanstack/vue-query'
import {
  cohortsControllerCreateMutation,
  cohortsControllerRemoveMutation,
  cohortsControllerUpdateMutation,
  coursesControllerCreateMutation,
  coursesControllerRemoveMutation,
  coursesControllerUpdateMutation,
  lessonsControllerCreateMutation,
  lessonsControllerRemoveMutation,
  lessonsControllerUpdateMutation,
} from '../../../generated/courses-api/@tanstack/vue-query.gen'
import { authorCourseKeys } from './keys'

export type CourseFields = Pick<CreateCourseDto, 'title' | 'description' | 'category_id' | 'level'>
export type AuthorLessonFields = Omit<CreateLessonDto, 'cohort_id'>

export function useCreateAuthorCourse(authorId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    ...coursesControllerCreateMutation(),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: authorCourseKeys.list(authorId),
        }),
        queryClient.invalidateQueries({
          queryKey: courseKeys.publishedList(),
        }),
      ])
    },
  })
}

export function useUpdateAuthorCourse(authorId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    ...coursesControllerUpdateMutation(),
    onSuccess: async (course) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: courseKeys.detail(course.id),
        }),
        queryClient.invalidateQueries({
          queryKey: authorCourseKeys.list(authorId),
        }),
        queryClient.invalidateQueries({
          queryKey: courseKeys.publishedList(),
        }),
      ])
    },
  })
}

export function useDeleteAuthorCourse(authorId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    ...coursesControllerRemoveMutation(),
    onSuccess: async (_, { path: { id } }) => {
      queryClient.removeQueries({
        queryKey: courseKeys.detail(id),
      })
      queryClient.removeQueries({
        queryKey: cohortKeys.forCourse(id),
      })

      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: authorCourseKeys.list(authorId),
        }),
        queryClient.invalidateQueries({
          queryKey: courseKeys.publishedList(),
        }),
      ])
    },
  })
}

export function useCreateAuthorCohort(courseId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    ...cohortsControllerCreateMutation(),
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: cohortKeys.forCourse(courseId),
      })
    },
  })
}

export function useUpdateAuthorCohort(courseId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    ...cohortsControllerUpdateMutation(),
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: cohortKeys.forCourse(courseId),
      })
    },
  })
}

export function useDeleteAuthorCohort(courseId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    ...cohortsControllerRemoveMutation(),
    onSuccess: (_, { path: { id } }) => {
      queryClient.removeQueries({
        queryKey: lessonKeys.list(id),
      })

      return queryClient.invalidateQueries({
        queryKey: cohortKeys.forCourse(courseId),
      })
    },
  })
}

function invalidateLessons(client: QueryClient, cohortId: string, id?: string) {
  const invalidations = [
    client.invalidateQueries({
      queryKey: lessonKeys.list(cohortId),
    }),
  ]
  if (id !== undefined) {
    invalidations.push(client.invalidateQueries({
      queryKey: lessonKeys.content(id),
    }))
  }
  return Promise.all(invalidations)
}

export function useCreateAuthorLesson(cohortId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    ...lessonsControllerCreateMutation(),
    onSuccess: () => {
      return invalidateLessons(queryClient, cohortId)
    },
  })
}

export function useUpdateAuthorLesson(cohortId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    ...lessonsControllerUpdateMutation(),
    onSuccess: (_, { path: { id } }) => {
      return invalidateLessons(queryClient, cohortId, id)
    },
  })
}

export function useDeleteAuthorLesson(cohortId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    ...lessonsControllerRemoveMutation(),
    onSuccess: (_, { path: { id } }) => {
      return invalidateLessons(queryClient, cohortId, id)
    },
  })
}
