<script setup lang="ts">
import type { CourseFields } from '../api/mutations'
import { courseDetailOptions } from '@domains/course/api/queries'
import { useQuery } from '@tanstack/vue-query'
import { UiStatus } from '@ui-kit'
import { RouterLink } from 'vue-router'
import { useUpdateAuthorCourse } from '../api/mutations'
import { AuthorCohorts } from '../blocks'
import { CourseForm } from '../cross/course-form'

interface Props {
  authorId: string
  courseId: string
}

const { authorId, courseId } = defineProps<Props>()

const { data: course } = useQuery(courseDetailOptions(() => {
  return courseId
}))

const {
  mutate: update,
  isSuccess: saved,
  reset,
} = useUpdateAuthorCourse(authorId)

function save(body: CourseFields, publication?: boolean) {
  update({
    path: { id: courseId },
    body: {
      ...body,
      is_published: publication,
    },
  })
}
</script>

<template>
  <main :class="$style.page">
    <nav
      :class="$style.breadcrumbs"
      aria-label="Навигация по курсам автора"
    >
      <RouterLink :to="{ name: 'author-courses' }">
        Мои курсы
      </RouterLink>
      <span aria-hidden="true">›</span>
      <span>Редактирование</span>
    </nav>
    <div :class="$style.heading">
      <div :class="$style.titleRow">
        <h1 :class="$style.title">
          {{ course?.title ?? 'Редактирование курса' }}
        </h1>
        <UiStatus
          v-if="course"
          :label="course.is_published ? 'Опубликован' : 'Черновик'"
          :tone="course.is_published ? 'done' : 'waiting'"
        />
      </div>
      <p
        v-if="course && !course.is_published"
        :class="$style.feedback"
      >
        Пока курс в черновиках, слушатели не видят его, потоки и уроки.
      </p>
    </div>
    <template v-if="course">
      <CourseForm
        :course="course"
        :saved="saved"
        @save="save"
        @change="reset"
      />
      <AuthorCohorts
        :course-id="course.id"
        :mentor-id="authorId"
      />
    </template>
  </main>
</template>

<style module>
.page {
  width: min(100% - 32px, 1200px);
  margin: 0 auto;
  padding: 40px 0 64px;
}

.breadcrumbs,
.titleRow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
}

.breadcrumbs {
  margin-bottom: 20px;
  color: var(--color-muted);
  font: var(--body-small-font);
}

.breadcrumbs a:hover {
  color: var(--color-accent-deep);
}

.heading {
  margin-bottom: 24px;
}

.title {
  margin: 0;
  font: var(--heading-one-font);
  overflow-wrap: anywhere;
}

.feedback {
  margin: 12px 0 0;
  color: var(--color-muted);
  font: var(--body-small-font);
}
</style>
