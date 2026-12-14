<script setup lang="ts">
import type { Cohort } from '../../../../../generated/courses-api'
import { UiButton } from '@ui-kit'
import { ref } from 'vue'
import { useCreateAuthorCohort, useUpdateAuthorCohort } from '../../../api/mutations'

interface Props {
  courseId: string
  mentorId: string
  cohort?: Cohort
}

const { courseId, mentorId, cohort } = defineProps<Props>()

const emit = defineEmits<{
  cancel: []
  saved: [id: string]
}>()

const number = ref<number | ''>(cohort?.number ?? '')
const capacity = ref<number | ''>(cohort?.capacity ?? '')

const startDate = ref(cohort?.start_date.slice(0, 10) ?? '')
const endDate = ref(cohort?.end_date.slice(0, 10) ?? '')

const { mutate: create } = useCreateAuthorCohort(courseId)
const { mutate: update } = useUpdateAuthorCohort(courseId)

function notifySaved(saved: Cohort) {
  emit('saved', saved.id)
}

function submit() {
  if (typeof number.value !== 'number' || typeof capacity.value !== 'number') {
    return
  }

  const body = {
    number: number.value,
    capacity: capacity.value,
    start_date: startDate.value,
    end_date: endDate.value,
  }

  if (cohort) {
    update({
      path: { id: cohort.id },
      body,
    }, {
      onSuccess: notifySaved,
    })
    return
  }

  create({
    body: {
      ...body,
      mentor_id: mentorId,
      course_id: courseId,
      is_published: false,
    },
  }, {
    onSuccess: notifySaved,
  })
}
</script>

<template>
  <form
    :class="$style.form"
    @submit.prevent="submit"
  >
    <h3 :class="$style.title">
      {{ cohort ? `Редактирование потока №${cohort.number}` : 'Новый поток' }}
    </h3>

    <fieldset :class="$style.fields">
      <label :class="$style.field">
        Номер потока
        <input
          v-model.number="number"
          name="number"
          type="number"
          min="0"
          required
        >
      </label>
      <label :class="$style.field">
        Количество мест
        <input
          v-model.number="capacity"
          name="capacity"
          type="number"
          :min="cohort?.enrolled ?? 0"
          required
        >
      </label>
      <label :class="$style.field">
        Дата начала
        <input
          v-model="startDate"
          name="start_date"
          type="date"
          required
        >
      </label>
      <label :class="$style.field">
        Дата окончания
        <input
          v-model="endDate"
          name="end_date"
          type="date"
          :min="startDate || undefined"
          required
        >
      </label>
    </fieldset>

    <div :class="$style.actions">
      <UiButton
        label="Отмена"
        variant="ghost"
        size="s"
        @click="emit('cancel')"
      />
      <UiButton
        :label="cohort ? 'Сохранить' : 'Создать поток'"
        size="s"
        type="submit"
      />
    </div>
  </form>
</template>

<style module>
.form {
  display: grid;
  gap: 16px;
  padding: 16px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-surface);
}

.title {
  margin: 0;
  font: var(--heading-three-font);
}

.fields {
  display: grid;
  min-width: 0;
  grid-template-columns: repeat(auto-fit, minmax(min(128px, 100%), 1fr));
  gap: 12px;
  margin: 0;
  padding: 0;
  border: 0;
}

.field {
  display: grid;
  gap: 6px;
  font: var(--label-font);
}

.field input {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 8px 10px;
  border: 1px solid var(--color-border-input);
  border-radius: 12px;
  color: var(--color-text);
  background: var(--color-surface);
  font: var(--body-small-font);
}

.field input:focus {
  border-color: var(--color-accent);
  outline: 0;
  box-shadow: var(--shadow-focus);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}
</style>
