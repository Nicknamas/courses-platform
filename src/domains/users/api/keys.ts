export const usersKeys = {
  all: ['users'] as const,
  lists: () => [...usersKeys.all, 'list'] as const,
  current: (userId: string | undefined) => [...usersKeys.all, 'current', userId] as const,
}
