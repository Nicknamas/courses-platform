<script setup lang="ts">
import type { CourseFields } from '../api/mutations'
import { RouterLink, useRouter } from 'vue-router'
import { useCreateAuthorCourse } from '../api/mutations'
import { CourseForm } from '../cross/course-form'

interface Props {
  authorId: string
}

const { authorId } = defineProps<Props>()

const router = useRouter()
const { mutate: create } = useCreateAuthorCourse(authorId)

function save(body: CourseFields) {
  create({
    body: {
      ...body,
      author_id: authorId,
      is_published: false,
    },
  }, {
    onSuccess: (course) => {
      return router.replace({
        name: 'author-course-edit',
        params: { courseId: course.id },
      })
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
      <span>Создание</span>
    </nav>
    <h1 :class="$style.title">
      Новый курс
    </h1>
    <CourseForm @save="save" />
  </main>
</template>

<style module>
.page {
  width: min(100% - 32px, 1200px);
  margin: 0 auto;
  padding: 40px 0 64px;
}

.breadcrumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 12px;
  margin-bottom: 20px;
  color: var(--color-muted);
  font: var(--body-small-font);
}

.breadcrumbs a:hover {
  color: var(--color-accent-deep);
}

.title {
  margin: 0 0 24px;
  font: var(--heading-one-font);
  overflow-wrap: anywhere;
}
</style>
