export const enrollmentKeys = {
  list: (userId?: string) => ['enrollments', 'list', userId] as const,
}
