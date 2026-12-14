<script setup lang="ts">
import type { Lesson } from '../../../../../generated/courses-api'
import type { AuthorLessonFields } from '../../../api/mutations'
import { UiButton, UiFormField } from '@ui-kit'
import { computed, ref } from 'vue'

interface Props {
  lesson?: Lesson
}

const { lesson } = defineProps<Props>()

const emit = defineEmits<{
  cancel: []
  save: [body: AuthorLessonFields]
}>()

const title = ref(lesson?.title ?? '')
const day = ref<number | ''>(lesson?.day ?? '')
const markdown = ref(lesson?.data ?? '')

const submitted = ref(false)

const titleError = computed(() => {
  if (submitted.value && !title.value.trim()) {
    return 'Введите название урока.'
  }

  return undefined
})

const markdownError = computed(() => {
  if (submitted.value && !markdown.value.trim()) {
    return 'Введите содержание урока.'
  }

  return undefined
})

function submit() {
  submitted.value = true

  if (titleError.value || markdownError.value || typeof day.value !== 'number') {
    return
  }

  emit('save', {
    title: title.value.trim(),
    day: day.value,
    data: markdown.value,
  })
}
</script>

<template>
  <form
    :class="$style.form"
    @submit.prevent="submit"
  >
    <h3 :class="$style.title">
      {{ lesson ? 'Редактирование урока' : 'Новый урок' }}
    </h3>

    <fieldset :class="$style.fields">
      <UiFormField
        v-model="title"
        name="title"
        label="Название урока"
        placeholder="Введите название"
        :maxlength="255"
        :error="titleError"
        required
      />
      <label :class="$style.day">
        День
        <input
          v-model.number="day"
          name="day"
          type="number"
          min="0"
          required
        >
      </label>
      <UiFormField
        v-model="markdown"
        :class="$style.markdown"
        name="markdown"
        label="Содержание урока (Markdown)"
        placeholder="Введите содержание урока"
        :error="markdownError"
        multiline
        required
      />
    </fieldset>

    <div :class="$style.actions">
      <UiButton
        label="Отмена"
        variant="ghost"
        size="s"
        @click="emit('cancel')"
      />
      <UiButton
        :label="lesson ? 'Сохранить' : 'Создать урок'"
        size="s"
        type="submit"
      />
    </div>
  </form>
</template>

<style module>
.form {
  display: grid;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-surface);
}

.title {
  margin: 0;
  font: var(--heading-three-font);
}

.fields {
  display: grid;
  min-width: 0;
  grid-template-columns: minmax(0, 1fr) 100px;
  gap: 12px;
  margin: 0;
  padding: 0;
  border: 0;
}

.day {
  display: grid;
  align-content: start;
  gap: 6px;
  font: var(--label-font);
}

.day input {
  width: 100%;
  min-height: 52px;
  padding: 12px 15px;
  border: 1px solid var(--color-border-input);
  border-radius: 12px;
  color: var(--color-text);
  background: var(--color-surface);
  font: var(--body-font);
}

.day input:focus {
  border-color: var(--color-accent);
  outline: 0;
  box-shadow: var(--shadow-focus);
}

.markdown {
  grid-column: 1 / -1;
}

.markdown textarea {
  font: var(--mono-font);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}

@media (width <= 480px) {
  .fields {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
