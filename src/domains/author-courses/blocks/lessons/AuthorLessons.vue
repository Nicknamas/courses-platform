<script setup lang="ts">
import type { AuthorLessonFields } from '../../api/mutations'
import { lessonContentOptions, lessonListOptions } from '@domains/lessons/api/queries'
import { useQuery } from '@tanstack/vue-query'
import { UiButton, UiIcon } from '@ui-kit'
import { computed, ref, useId } from 'vue'
import { useCreateAuthorLesson, useDeleteAuthorLesson, useUpdateAuthorLesson } from '../../api/mutations'
import LessonForm from './ui/LessonForm.vue'

type Action = { type: 'create' } | { type: 'edit' | 'delete', id: string }

interface Props {
  cohortId: string
  cohortNumber: number
}

const { cohortId, cohortNumber } = defineProps<Props>()

const headingId = useId()

const action = ref<Action>()

const editingId = computed(() => {
  const currentAction = action.value

  if (currentAction?.type !== 'edit') {
    return undefined
  }

  return currentAction.id
})

const { data: lessons } = useQuery(lessonListOptions(() => {
  return cohortId
}))
const { data: lesson } = useQuery(lessonContentOptions(editingId))

const { mutate: create } = useCreateAuthorLesson(cohortId)
const { mutate: update } = useUpdateAuthorLesson(cohortId)
const { mutate: remove } = useDeleteAuthorLesson(cohortId)

function closeAction() {
  action.value = undefined
}

function saveLesson(body: AuthorLessonFields) {
  const id = editingId.value

  if (id !== undefined) {
    update({
      path: { id },
      body,
    }, {
      onSuccess: closeAction,
    })
    return
  }

  create({
    body: {
      ...body,
      cohort_id: cohortId,
    },
  }, {
    onSuccess: closeAction,
  })
}

function deleteLesson(id: string) {
  remove({
    path: { id },
  }, {
    onSuccess: closeAction,
  })
}
</script>

<template>
  <section
    :aria-labelledby="headingId"
    :class="$style.card"
  >
    <div :class="$style.header">
      <div>
        <h2
          :id="headingId"
          :class="$style.title"
        >
          Программа потока №{{ cohortNumber }}
        </h2>
        <p :class="$style.message">
          Дни отсчитываются от старта потока.
        </p>
      </div>
      <UiButton
        label="Добавить урок"
        variant="secondary"
        size="s"
        :disabled="action?.type === 'create'"
        @click="action = { type: 'create' }"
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

    <LessonForm
      v-if="action?.type === 'create'"
      @save="saveLesson"
      @cancel="closeAction"
    />

    <p
      v-if="lessons?.length === 0"
      :class="$style.message"
    >
      В потоке пока нет уроков.
    </p>
    <ul
      v-else-if="lessons"
      :class="$style.list"
    >
      <li
        v-for="item in lessons"
        :key="item.id"
        :class="$style.item"
      >
        <div :class="$style.row">
          <p :class="$style.lessonTitle">
            {{ item.title }}
          </p>
          <div :class="$style.actions">
            <span :class="$style.day">
              <UiIcon
                name="calendar"
                size="15"
                aria-hidden="true"
              />
              День {{ item.day }}
            </span>
            <UiButton
              label="Изменить"
              variant="ghost"
              size="s"
              :aria-label="`Изменить урок «${item.title}»`"
              :disabled="editingId === item.id"
              @click="action = { type: 'edit', id: item.id }"
            />
            <UiButton
              label="Удалить"
              variant="ghost"
              size="s"
              :aria-label="`Удалить урок «${item.title}»`"
              :disabled="action?.type === 'delete' && action.id === item.id"
              @click="action = { type: 'delete', id: item.id }"
            />
          </div>
        </div>

        <LessonForm
          v-if="editingId === item.id && lesson"
          :lesson="lesson"
          @save="saveLesson"
          @cancel="closeAction"
        />

        <div
          v-if="action?.type === 'delete' && action.id === item.id"
          :class="$style.confirmation"
        >
          <p :class="$style.confirmationText">
            Удалить урок «{{ item.title }}»? Отменить удаление нельзя.
          </p>
          <div :class="$style.actions">
            <UiButton
              label="Отмена"
              variant="ghost"
              size="s"
              @click="closeAction"
            />
            <UiButton
              label="Удалить урок"
              variant="danger"
              size="s"
              @click="deleteLesson(item.id)"
            />
          </div>
        </div>
      </li>
    </ul>
  </section>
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
.actions,
.day {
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

.list {
  display: grid;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.item {
  display: grid;
  gap: 8px;
  min-width: 0;
  padding: 8px 12px;
  border-radius: 12px;
  background: var(--color-subtle);
}

.lessonTitle {
  flex: 1 1 200px;
  margin: 0;
  font: var(--label-font);
  overflow-wrap: anywhere;
}

.day {
  gap: 5px;
}

.day,
.message {
  margin: 0;
  color: var(--color-muted);
  font: var(--body-small-font);
}

.confirmation {
  display: grid;
  justify-items: start;
  gap: 8px;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-surface);
}

.confirmationText {
  margin: 0;
  font: var(--body-small-font);
  overflow-wrap: anywhere;
}

@media (width <= 560px) {
  .card {
    padding: 16px;
  }
}
</style>
