import type { UserDto } from '../../../generated/courses-api'

export const userRoleLabels: Record<UserDto['role'], string> = {
  Admin: 'Администратор',
  Author: 'Автор',
  User: 'Слушатель',
}
