import type { Course } from '../../../generated/courses-api/types.gen'

export const courseLevelLabels: Record<Course['level'], string> = {
  Junior: 'junior',
  Middle: 'middle',
  Senior: 'senior',
} as const
