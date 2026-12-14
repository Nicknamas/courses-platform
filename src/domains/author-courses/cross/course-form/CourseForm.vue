<script setup lang="ts">
import type { Course } from '../../../../generated/courses-api'
import type { CourseFields } from '../../api/mutations'
import { categoryListOptions } from '@domains/categories/api/queries'
import { courseLevelLabels } from '@domains/course/model/level'
import { useQuery } from '@tanstack/vue-query'
import { UiButton, UiFormField, UiSelect } from '@ui-kit'
import { computed, reactive, useId } from 'vue'

interface Props {
  course?: Course
  saved?: boolean
}

const { course, saved } = defineProps<Props>()

const emit = defineEmits<{
  save: [body: CourseFields, publication?: boolean]
  change: []
}>()

const categoryId = useId()
const levelId = useId()

const { data: categories } = useQuery(categoryListOptions())

const form = reactive<CourseFields>({
  title: course?.title ?? '',
  description: course?.description ?? '',
  category_id: course?.category_id ?? '',
  level: course?.level ?? 'Junior',
})

const categoryOptions = computed(() => {
  const options = [
    { label: 'Выберите категорию', value: '' },
  ]

  for (const category of categories.value ?? []) {
    options.push({
      label: category.name,
      value: category.id,
    })
  }

  return options
})

const levels = Object.keys(courseLevelLabels) as Course['level'][]
const levelOptions: { label: string, value: Course['level'] }[] = []

for (const level of levels) {
  levelOptions.push({
    label: courseLevelLabels[level],
    value: level,
  })
}

const canSave = computed(() => {
  return Boolean(form.title.trim() && form.description.trim() && form.category_id)
})

function changeLevel(value: string) {
  if (levels.includes(value as Course['level'])) {
    form.level = value as Course['level']
  }
}

function submit(event: SubmitEvent) {
  if (!canSave.value) {
    return
  }

  const togglesPublication = event.submitter?.getAttribute('value') === 'toggle-publication'
  let publication: boolean | undefined

  if (togglesPublication && course) {
    publication = !course.is_published
  }

  form.title = form.title.trim()
  form.description = form.description.trim()

  emit('save', { ...form }, publication)
}
</script>

<template>
  <section :class="$style.details">
    <h2 :class="$style.subtitle">
      Основное
    </h2>
    <p v-if="categories?.length === 0">
      Нет категорий для выбора.
    </p>
    <form
      @input="saved && emit('change')"
      @submit.prevent="submit"
    >
      <fieldset
        :class="$style.fields"
        aria-label="Основные сведения о курсе"
      >
        <UiFormField
          v-model="form.title"
          :class="$style.wide"
          label="Название курса"
          placeholder="Например, Тестирование Node.js-приложений"
          name="title"
          :maxlength="255"
          required
        />
        <div :class="$style.selectField">
          <label :for="categoryId">Категория</label>
          <UiSelect
            :id="categoryId"
            v-model="form.category_id"
            name="category"
            :options="categoryOptions"
            required
          />
        </div>
        <div :class="$style.selectField">
          <label :for="levelId">Уровень</label>
          <UiSelect
            :id="levelId"
            :model-value="form.level"
            name="level"
            :options="levelOptions"
            @update:model-value="changeLevel"
          />
        </div>
        <UiFormField
          v-model="form.description"
          :class="$style.wide"
          label="Описание"
          placeholder="Расскажите, чему научатся слушатели"
          name="description"
          :maxlength="255"
          multiline
          required
        />
      </fieldset>
      <p
        v-if="saved"
        :class="$style.feedback"
        role="status"
      >
        Изменения сохранены.
      </p>
      <p
        v-else-if="!course"
        :class="$style.feedback"
      >
        Курс будет сохранён как черновик. Затем можно добавить потоки и уроки.
      </p>
      <div :class="$style.actions">
        <UiButton
          :label="course ? 'Сохранить' : 'Создать черновик'"
          :variant="course ? 'secondary' : 'primary'"
          :disabled="!canSave"
          type="submit"
        />
        <UiButton
          v-if="course"
          :label="course.is_published ? 'Снять с публикации' : 'Опубликовать'"
          :disabled="!canSave"
          type="submit"
          value="toggle-publication"
        />
      </div>
    </form>
  </section>
</template>

<style module>
.details {
  margin-bottom: 20px;
  padding: 24px;
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.subtitle {
  margin: 0 0 16px;
  font: var(--heading-three-font);
}

.fields {
  display: grid;
  min-width: 0;
  grid-template-columns: minmax(0, 1fr) minmax(130px, 210px);
  gap: 16px;
  margin: 0;
  padding: 0;
  border: 0;
}

.wide {
  grid-column: 1 / -1;
}

.selectField {
  display: grid;
  min-width: 0;
  gap: 6px;
  font: var(--label-font);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px 12px;
  margin-top: 20px;
}

.feedback {
  margin: 12px 0 0;
  color: var(--color-muted);
  font: var(--body-small-font);
}

@media (width <= 560px) {
  .fields {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
