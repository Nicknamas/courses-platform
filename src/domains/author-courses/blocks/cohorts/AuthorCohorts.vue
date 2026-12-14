<script setup lang="ts">
import type { Cohort } from '../../../../generated/courses-api'
import { cohortListOptions } from '@domains/cohorts/api/queries'
import { useQuery } from '@tanstack/vue-query'
import { UiBadge, UiButton, UiIcon, UiToggle } from '@ui-kit'
import { computed, ref, useId } from 'vue'
import { useDeleteAuthorCohort, useUpdateAuthorCohort } from '../../api/mutations'
import { DeleteConfirmation } from '../../cross/delete-confirmation'
import { AuthorLessons } from '../lessons'
import CohortForm from './ui/CohortForm.vue'

interface Props {
  courseId: string
  mentorId: string
}

const { courseId, mentorId } = defineProps<Props>()

const headingId = useId()

const selectedCohortId = ref<string>()
const editor = ref<{ cohort?: Cohort }>()
const cohortToDelete = ref<Cohort>()

const { data: cohorts } = useQuery(cohortListOptions(() => {
  return courseId
}))

const { mutate: update } = useUpdateAuthorCohort(courseId)
const { mutate: remove } = useDeleteAuthorCohort(courseId)

const activeCohort = computed(() => {
  const availableCohorts = cohorts.value
  const selectedId = selectedCohortId.value

  if (!availableCohorts || selectedId === undefined) {
    return undefined
  }

  for (const cohort of availableCohorts) {
    if (cohort.id === selectedId) {
      return cohort
    }
  }

  return undefined
})

const dateFormat = new Intl.DateTimeFormat('ru', {
  dateStyle: 'medium',
  timeZone: 'UTC',
})

function cohortDateRange(cohort: Cohort) {
  const start = dateFormat.format(new Date(cohort.start_date))
  const end = dateFormat.format(new Date(cohort.end_date))

  return `${start} — ${end}`
}

function editCohort(cohort: Cohort) {
  editor.value = { cohort }
}

function changePublication(id: string, published: boolean) {
  update({
    path: { id },
    body: { is_published: published },
  })
}

function closeDelete() {
  cohortToDelete.value = undefined
}

function deleteCohort(id: string) {
  remove({
    path: { id },
  }, {
    onSuccess: closeDelete,
  })
}
</script>

<template>
  <section
    :aria-labelledby="headingId"
    :class="$style.card"
  >
    <div :class="$style.header">
      <h2
        :id="headingId"
        :class="$style.title"
      >
        Потоки курса
      </h2>
      <UiButton
        label="Новый поток"
        size="s"
        :disabled="editor !== undefined"
        @click="editor = {}"
      >
        <template #leading>
          <UiIcon
            name="plus"
            size="16"
            aria-hidden="true"
          />
        </template>
      </UiButton>
    </div>

    <div :class="[$style.content, editor && $style.withEditor]">
      <div :class="$style.listBody">
        <p
          v-if="cohorts?.length === 0"
          :class="$style.message"
        >
          У курса пока нет потоков. Создайте поток, чтобы добавить уроки.
        </p>
        <ul
          v-else-if="cohorts"
          :class="$style.list"
        >
          <li
            v-for="cohort in cohorts"
            :key="cohort.id"
            :class="[$style.row, activeCohort?.id === cohort.id && $style.selected]"
          >
            <div :class="$style.rowBody">
              <div :class="$style.rowTitle">
                <h3>Поток №{{ cohort.number }}</h3>
                <UiBadge
                  :label="cohort.is_published ? 'Опубликован' : 'Черновик'"
                  :tone="cohort.is_published ? 'success' : 'neutral'"
                />
              </div>
              <div :class="$style.metadata">
                <span>
                  <UiIcon
                    name="calendar"
                    size="15"
                    aria-hidden="true"
                  />
                  {{ cohortDateRange(cohort) }}
                </span>
                <span>
                  <UiIcon
                    name="users"
                    size="15"
                    aria-hidden="true"
                  />
                  Занято {{ cohort.enrolled }} из {{ cohort.capacity }} мест
                </span>
              </div>
            </div>
            <div :class="$style.actions">
              <UiToggle
                label="Публикация"
                :model-value="cohort.is_published"
                @update:model-value="changePublication(cohort.id, $event)"
              />
              <UiButton
                label="Изменить"
                variant="ghost"
                size="s"
                :aria-label="`Изменить поток №${cohort.number}`"
                :disabled="editor !== undefined"
                @click="editCohort(cohort)"
              />
              <UiButton
                label="Уроки"
                :variant="activeCohort?.id === cohort.id ? 'primary' : 'secondary'"
                size="s"
                :aria-label="`Уроки потока №${cohort.number}`"
                :aria-pressed="activeCohort?.id === cohort.id"
                @click="selectedCohortId = cohort.id"
              />
              <UiButton
                label="Удалить"
                variant="ghost"
                size="s"
                :aria-label="`Удалить поток №${cohort.number}`"
                :disabled="editor !== undefined"
                @click="cohortToDelete = cohort"
              />
            </div>
          </li>
        </ul>
      </div>

      <CohortForm
        v-if="editor"
        :course-id="courseId"
        :mentor-id="mentorId"
        :cohort="editor.cohort"
        @cancel="editor = undefined"
        @saved="editor = undefined"
      />
    </div>

    <DeleteConfirmation
      v-if="cohortToDelete"
      :title="`Удалить поток №${cohortToDelete.number}?`"
      @cancel="closeDelete"
      @confirm="deleteCohort(cohortToDelete.id)"
    />
  </section>

  <AuthorLessons
    v-if="activeCohort"
    :key="activeCohort.id"
    :class="$style.program"
    :cohort-id="activeCohort.id"
    :cohort-number="activeCohort.number"
  />
</template>

<style module>
.card {
  display: grid;
  gap: 16px;
  padding: 24px;
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.header,
.row,
.rowTitle,
.metadata,
.metadata span,
.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.header,
.row {
  justify-content: space-between;
  column-gap: 16px;
}

.title {
  margin: 0;
  font: var(--heading-two-font);
}

.content {
  display: grid;
  align-items: start;
  gap: 16px;
}

.listBody {
  min-width: 0;
}

.list {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.row {
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 14px;
  background: var(--color-subtle);
}

.selected {
  border-color: var(--color-accent);
  background: var(--color-accent-light);
}

.rowBody {
  display: grid;
  gap: 5px;
}

.rowTitle h3 {
  margin: 0;
  font: var(--label-font);
}

.metadata {
  column-gap: 16px;
  color: var(--color-muted);
  font: var(--body-small-font);
}

.metadata span {
  gap: 5px;
}

.message {
  margin: 0;
  color: var(--color-muted);
  font: var(--body-small-font);
}

.program {
  margin-top: 20px;
}

@media (width >= 960px) {
  .withEditor {
    grid-template-columns: minmax(0, 2fr) minmax(280px, 1fr);
  }
}

@media (width <= 560px) {
  .card {
    padding: 16px;
  }
}
</style>
