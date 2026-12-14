export const lessonKeys = {
  all: ['lessons'] as const,
  list: (cohortId: string | undefined) => [...lessonKeys.all, 'list', cohortId] as const,
  content: (id: string | undefined) => [...lessonKeys.all, 'content', id] as const,
}
