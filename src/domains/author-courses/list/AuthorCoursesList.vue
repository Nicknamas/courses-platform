<script setup lang="ts">
import { courseLevelLabels } from '@domains/course/model/level'
import { useQuery } from '@tanstack/vue-query'
import { UiButton, UiIcon, UiStatus } from '@ui-kit'
import { computed, ref } from 'vue'
import { useDeleteAuthorCourse } from '../api/mutations'
import { authorCourseListOptions } from '../api/queries'
import { DeleteConfirmation } from '../cross/delete-confirmation'

interface Props {
  authorId: string
}

const { authorId } = defineProps<Props>()

const filters = [
  { id: 'all', label: 'Все' },
  { id: 'published', label: 'Опубликованные' },
  { id: 'draft', label: 'Черновики' },
] as const

const selected = ref<(typeof filters)[number]['id']>('all')
const courseToDelete = ref<{ id: string, title: string }>()

const { data: courses } = useQuery(authorCourseListOptions(() => {
  return authorId
}))

const { mutate: remove } = useDeleteAuthorCourse(authorId)

const counts = computed(() => {
  const allCourses = courses.value ?? []
  let published = 0

  for (const course of allCourses) {
    if (course.is_published) {
      published++
    }
  }

  return {
    all: allCourses.length,
    published,
    draft: allCourses.length - published,
  }
})

const visibleCourses = computed(() => {
  const allCourses = courses.value
  const filter = selected.value

  if (!allCourses || filter === 'all') {
    return allCourses
  }

  const showPublished = filter === 'published'
  const matchingCourses = []

  for (const course of allCourses) {
    if (course.is_published === showPublished) {
      matchingCourses.push(course)
    }
  }

  return matchingCourses
})

const dateFormatter = new Intl.DateTimeFormat('ru', { dateStyle: 'medium' })

function closeDelete() {
  courseToDelete.value = undefined
}

function deleteCourse(id: string) {
  remove({
    path: { id },
  }, {
    onSuccess: closeDelete,
  })
}
</script>

<template>
  <main :class="$style.page">
    <div :class="$style.heading">
      <div>
        <h1 :class="$style.title">
          Мои курсы
        </h1>
        <p
          v-if="courses"
          :class="$style.meta"
        >
          Всего курсов: {{ counts.all }}
        </p>
      </div>
      <UiButton
        label="Создать курс"
        :to="{ name: 'author-course-new' }"
      >
        <template #leading>
          <span aria-hidden="true">+</span>
        </template>
      </UiButton>
    </div>

    <div
      v-if="courses?.length"
      :class="$style.filters"
      role="group"
      aria-label="Статус курса"
    >
      <button
        v-for="filter in filters"
        :key="filter.id"
        type="button"
        :class="[$style.filter, selected === filter.id && $style.selected]"
        :aria-pressed="selected === filter.id"
        @click="selected = filter.id"
      >
        {{ filter.label }} <span :class="$style.count">{{ counts[filter.id] }}</span>
      </button>
    </div>

    <section
      v-if="visibleCourses"
      :class="$style.results"
    >
      <p
        v-if="!visibleCourses.length"
        :class="$style.message"
      >
        {{ selected === 'all' ? 'Пока нет курсов. Создайте первый курс, чтобы добавить потоки и уроки.' : 'Нет курсов с этим статусом.' }}
      </p>
      <table
        v-else
        :class="$style.table"
      >
        <thead>
          <tr>
            <th scope="col">
              Курс
            </th>
            <th scope="col">
              Статус
            </th>
            <th scope="col">
              Действия
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="course in visibleCourses"
            :key="course.id"
          >
            <th scope="row">
              <div :class="$style.course">
                <span
                  :class="$style.cover"
                  aria-hidden="true"
                >
                  <UiIcon name="book" />
                </span>
                <div>
                  {{ course.title }}
                  <p :class="$style.meta">
                    {{ courseLevelLabels[course.level] }} · обновлён {{ dateFormatter.format(new Date(course.updatedAt)) }}
                  </p>
                </div>
              </div>
            </th>
            <td>
              <UiStatus
                :label="course.is_published ? 'Опубликован' : 'Черновик'"
                :tone="course.is_published ? 'done' : 'waiting'"
              />
            </td>
            <td>
              <div :class="$style.actions">
                <UiButton
                  label="Редактировать"
                  variant="secondary"
                  size="s"
                  :to="{ name: 'author-course-edit', params: { courseId: course.id } }"
                />
                <UiButton
                  label="Удалить"
                  variant="ghost"
                  size="s"
                  :aria-label="`Удалить курс «${course.title}»`"
                  @click="courseToDelete = course"
                />
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <DeleteConfirmation
      v-if="courseToDelete"
      :title="`Удалить курс «${courseToDelete.title}»?`"
      @cancel="closeDelete"
      @confirm="deleteCourse(courseToDelete.id)"
    />
  </main>
</template>

<style module>
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.page {
  width: min(100% - 32px, 1200px);
  margin: 0 auto;
  padding: 40px 0 64px;
}

.heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px 24px;
  margin-bottom: 24px;
}

.title {
  margin: 0;
  font: var(--heading-one-font);
  overflow-wrap: anywhere;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.filter {
  padding: 8px 14px;
  border: 0;
  border-radius: 999px;
  color: var(--color-body);
  background: transparent;
  font: var(--label-font);
  cursor: pointer;
}

.filter:hover,
.selected {
  color: var(--color-text);
  background: var(--color-surface);
}

.selected {
  box-shadow: var(--shadow-card);
}

.count {
  margin-left: 4px;
  padding: 2px 6px;
  border-radius: 999px;
  background: var(--color-subtle);
  font: var(--label-small-font);
}

.selected .count {
  color: var(--color-accent-deep);
  background: var(--color-accent-light);
}

.results {
  overflow: auto;
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.message {
  margin: 0;
  padding: 24px;
}

.table {
  width: 100%;
  min-width: 520px;
  border-collapse: collapse;
  text-align: left;
  font: var(--body-small-font);
}

.table th,
.table td {
  padding: 12px 24px;
  border-bottom: 1px solid var(--color-border);
}

.table thead {
  color: var(--color-muted);
  background: var(--color-subtle);
}

.table tr:last-child > * {
  border-bottom: 0;
}

.table th:first-child {
  width: 60%;
}

.course {
  display: flex;
  align-items: center;
  gap: 12px;
  font: var(--label-font);
}

.cover {
  display: grid;
  width: 56px;
  height: 40px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 8px;
  color: var(--color-accent);
  background: var(--color-code-bg);
}

.meta {
  margin: 4px 0 0;
  color: var(--color-muted);
  font: var(--body-small-font);
}
</style>
