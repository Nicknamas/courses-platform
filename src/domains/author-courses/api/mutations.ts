import type { QueryClient } from '@tanstack/vue-query'
import type { Cohort, Course, CreateCourseDto, CreateLessonDto } from '../../../generated/courses-api'
import { cohortKeys } from '@domains/cohorts/api/keys'
import { courseKeys } from '@domains/course/api/keys'
import { courseDetailOptions, publishedCourseListOptions } from '@domains/course/api/queries'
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
import { authorCourseListOptions } from './queries'

export type CourseFields = Pick<CreateCourseDto, 'title' | 'description' | 'category_id' | 'level'>
export type AuthorLessonFields = Omit<CreateLessonDto, 'cohort_id'>

async function cacheSavedCourse(queryClient: QueryClient, authorId: string, course: Course) {
  const detailKey = courseDetailOptions(course.id).queryKey
  const previous = queryClient.getQueryData(detailKey)
  queryClient.setQueryData(detailKey, course)

  const invalidations = [
    queryClient.invalidateQueries({
      queryKey: authorCourseKeys.list(authorId),
    }),
  ]

  if (course.is_published || previous?.is_published) {
    invalidations.push(queryClient.invalidateQueries({
      queryKey: courseKeys.publishedList(),
    }))
  }

  await Promise.all(invalidations)
}

export function useCreateAuthorCourse(authorId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    ...coursesControllerCreateMutation(),
    onSuccess: (course) => {
      return cacheSavedCourse(queryClient, authorId, course)
    },
  })
}

export function useUpdateAuthorCourse(authorId: string) {
  const queryClient = useQueryClient()

  return useMutation({
    ...coursesControllerUpdateMutation(),
    onSuccess: (course) => {
      return cacheSavedCourse(queryClient, authorId, course)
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

      const lists = [
        authorCourseListOptions(authorId),
        publishedCourseListOptions(),
      ]
      await Promise.all(lists.map(({ queryKey }) => queryClient.cancelQueries({ queryKey })))
      for (const { queryKey } of lists) {
        queryClient.setQueryData(queryKey, courses => courses?.filter(course => course.id !== id))
      }
      await Promise.all(lists.map(({ queryKey }) => queryClient.invalidateQueries({ queryKey })))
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
    onSuccess: async (_, { path: { id } }) => {
      queryClient.removeQueries({
        queryKey: lessonKeys.list(id),
      })

      const filter = {
        queryKey: cohortKeys.forCourse(courseId),
      }
      await queryClient.cancelQueries(filter)
      queryClient.setQueriesData<Cohort[]>(filter, cohorts => cohorts?.filter(cohort => cohort.id !== id))
      await queryClient.invalidateQueries(filter)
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
