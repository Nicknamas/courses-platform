export interface CourseLesson {
  title: string
  day: number
  assignmentDays?: number
}

export interface CourseCohort {
  id: string
  number: number
  startDate: string
  endDate: string
  firstLessonDate: string
  capacity: number
  enrolled: number
}

export interface CourseDetails {
  description: string
  lessons: CourseLesson[]
  cohorts: CourseCohort[]
}

export const demoCourseDetails: Record<string, CourseDetails | undefined> = {
  'nestjs': {
    description: 'Соберёте REST API для онлайн-платформы: модули, DTO и валидация, JWT и роли, TypeORM, загрузка файлов, тесты, Swagger и деплой в Docker. Каждая тема закрепляется заданием, которое проверяет автор.',
    lessons: [
      { title: 'Введение в NestJS', day: 1 },
      { title: 'Модули и провайдеры', day: 2 },
      { title: 'Контроллеры и маршруты', day: 3, assignmentDays: 3 },
      { title: 'DTO и валидация', day: 4, assignmentDays: 3 },
      { title: 'Guards и роли', day: 5, assignmentDays: 3 },
      { title: 'Работа с TypeORM', day: 11 },
      { title: 'Миграции и сиды', day: 14, assignmentDays: 3 },
      { title: 'Загрузка файлов', day: 17, assignmentDays: 3 },
      { title: 'Тестирование', day: 20, assignmentDays: 3 },
      { title: 'Swagger и документация', day: 23 },
      { title: 'Docker и деплой', day: 26, assignmentDays: 3 },
      { title: 'Финальный проект', day: 29, assignmentDays: 7 },
    ],
    cohorts: [
      {
        id: 'nestjs-3',
        number: 3,
        startDate: '1 дек',
        endDate: '29 дек',
        firstLessonDate: '1 декабря в 00:00',
        capacity: 30,
        enrolled: 30,
      },
      {
        id: 'nestjs-4',
        number: 4,
        startDate: '1 дек',
        endDate: '29 дек',
        firstLessonDate: '1 декабря в 00:00',
        capacity: 30,
        enrolled: 25,
      },
      {
        id: 'nestjs-5',
        number: 5,
        startDate: '12 янв',
        endDate: '9 фев',
        firstLessonDate: '12 января в 00:00',
        capacity: 30,
        enrolled: 0,
      },
    ],
  },
  'postgresql': {
    description: 'Научитесь проектировать реляционные базы данных и писать SQL для backend-приложений. Разберёте индексы, транзакции, оптимизацию запросов и работу с PostgreSQL на практических задачах с проверкой автора.',
    lessons: [
      { title: 'Знакомство с PostgreSQL', day: 1 },
      { title: 'Таблицы и типы данных', day: 2 },
      { title: 'Запросы и фильтрация', day: 3, assignmentDays: 3 },
      { title: 'Связи и JOIN', day: 5, assignmentDays: 3 },
      { title: 'Агрегации и группировка', day: 7 },
      { title: 'Индексы и планы запросов', day: 9, assignmentDays: 3 },
      { title: 'Транзакции и блокировки', day: 11 },
      { title: 'Оптимизация запросов', day: 13, assignmentDays: 3 },
      { title: 'Резервное копирование', day: 16 },
      { title: 'Финальный проект', day: 19, assignmentDays: 7 },
    ],
    cohorts: [
      {
        id: 'postgresql-2',
        number: 2,
        startDate: '24 ноя',
        endDate: '12 дек',
        firstLessonDate: '24 ноября в 00:00',
        capacity: 30,
        enrolled: 18,
      },
      {
        id: 'postgresql-3',
        number: 3,
        startDate: '15 янв',
        endDate: '2 фев',
        firstLessonDate: '15 января в 00:00',
        capacity: 30,
        enrolled: 0,
      },
    ],
  },
  'go-grpc': {
    description: 'Построите микросервисное приложение на Go: от контрактов Protocol Buffers и gRPC до взаимодействия сервисов, тестирования и запуска в Docker. Практические задания помогут собрать сервис, готовый к развёртыванию.',
    lessons: [
      { title: 'Архитектура микросервисов', day: 1 },
      { title: 'Структура приложения на Go', day: 2 },
      { title: 'Контракты Protocol Buffers', day: 4, assignmentDays: 3 },
      { title: 'Первый gRPC-сервис', day: 7 },
      { title: 'Обработка ошибок', day: 10, assignmentDays: 3 },
      { title: 'Контекст и отмена запросов', day: 13 },
      { title: 'Аутентификация сервисов', day: 16, assignmentDays: 3 },
      { title: 'Работа с PostgreSQL', day: 19 },
      { title: 'Транзакции', day: 22, assignmentDays: 3 },
      { title: 'Асинхронное взаимодействие', day: 25 },
      { title: 'Логирование и метрики', day: 28 },
      { title: 'Интеграционные тесты', day: 31, assignmentDays: 3 },
      { title: 'Контейнеризация', day: 34 },
      { title: 'Конфигурация окружения', day: 38 },
      { title: 'Подготовка к деплою', day: 43 },
      { title: 'Финальный проект', day: 48, assignmentDays: 7 },
    ],
    cohorts: [
      {
        id: 'go-grpc-3',
        number: 3,
        startDate: '28 ноя',
        endDate: '14 янв',
        firstLessonDate: '28 ноября в 00:00',
        capacity: 30,
        enrolled: 28,
      },
      {
        id: 'go-grpc-4',
        number: 4,
        startDate: '19 янв',
        endDate: '7 мар',
        firstLessonDate: '19 января в 00:00',
        capacity: 30,
        enrolled: 0,
      },
    ],
  },
}
