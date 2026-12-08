export type CourseLevel = 'junior' | 'middle' | 'senior'

export interface Course {
  id: string
  title: string
  category: string
  author: string
  initials: string
  tags: string[]
  level: CourseLevel
  meta: string
  command: string
}

export const courseCategories = [
  { id: 'all', label: 'Все' },
  { id: 'backend', label: 'Backend' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'devops', label: 'DevOps' },
  { id: 'databases', label: 'Базы данных' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'data', label: 'Data / ML' },
  { id: 'qa', label: 'QA' },
]

export const courseLevels: CourseLevel[] = ['junior', 'middle', 'senior']

export const demoCourses: Course[] = [
  {
    id: 'nestjs',
    title: 'NestJS: от основ до продакшена',
    category: 'backend',
    author: 'Илья Петров',
    initials: 'ИП',
    tags: ['NestJS', 'TypeScript', 'PostgreSQL'],
    level: 'middle',
    meta: '12 уроков · старт 1 дек · 5 мест',
    command: 'nest new api',
  },
  {
    id: 'postgresql',
    title: 'PostgreSQL для backend-разработчика',
    category: 'databases',
    author: 'Ольга Белова',
    initials: 'ОБ',
    tags: ['PostgreSQL', 'SQL'],
    level: 'middle',
    meta: '10 уроков · старт 24 ноя · 12 мест',
    command: 'psql -d shop',
  },
  {
    id: 'go-grpc',
    title: 'Go: микросервисы и gRPC',
    category: 'backend',
    author: 'Артём Ким',
    initials: 'АК',
    tags: ['Go', 'gRPC', 'Docker'],
    level: 'senior',
    meta: '16 уроков · старт 28 ноя · 2 места',
    command: 'go run ./cmd/api',
  },
]
