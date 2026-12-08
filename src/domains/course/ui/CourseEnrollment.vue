<script setup lang="ts">
import type { CourseCohort } from '../model/courseDetails'
import { UiButton, UiProgress } from '@ui-kit'
import { computed, ref } from 'vue'

interface Props {
  cohorts: CourseCohort[]
}

interface Emits {
  enroll: [cohort: CourseCohort]
}

const { cohorts } = defineProps<Props>()

const emit = defineEmits<Emits>()

const selectedCohortId = ref<string>()

const selectedCohort = computed(() => {
  return cohorts.find(cohort => cohort.id === selectedCohortId.value) ?? cohorts[0]
})

const availablePlaces = computed(() => {
  if (!selectedCohort.value) {
    return 0
  }

  return Math.max(0, selectedCohort.value.capacity - selectedCohort.value.enrolled)
})

const occupancyPercentage = computed(() => {
  if (!selectedCohort.value || selectedCohort.value.capacity <= 0) {
    return 0
  }

  return Math.min(100, Math.round(
    selectedCohort.value.enrolled / selectedCohort.value.capacity * 100,
  ))
})

function getAvailablePlacesLabel(cohort: CourseCohort) {
  const count = Math.max(0, cohort.capacity - cohort.enrolled)
  const lastTwoDigits = count % 100
  const lastDigit = count % 10

  if (count === 0) {
    return 'Мест нет'
  }

  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
    return `${count} мест`
  }

  if (lastDigit === 1) {
    return `${count} место`
  }

  if (lastDigit >= 2 && lastDigit <= 4) {
    return `${count} места`
  }

  return `${count} мест`
}
</script>

<template>
  <aside :class="$style.enrollment">
    <fieldset :class="$style.cohorts">
      <legend :class="$style.title">
        Выберите поток
      </legend>

      <label
        v-for="cohort in cohorts"
        :key="cohort.id"
        :class="[
          $style.option,
          selectedCohort?.id === cohort.id && $style.selected,
        ]"
      >
        <input
          :class="$style.radio"
          :checked="selectedCohort?.id === cohort.id"
          :value="cohort.id"
          name="course-cohort"
          type="radio"
          @change="selectedCohortId = cohort.id"
        >

        <div :class="$style.cohortDetails">
          <p :class="$style.cohortTitle">
            Поток #{{ cohort.number }}
          </p>
          <p :class="$style.dates">
            Старт {{ cohort.startDate }} · финиш {{ cohort.endDate }}
          </p>
        </div>

        <p :class="$style.places">
          {{ getAvailablePlacesLabel(cohort) }}
        </p>
      </label>
    </fieldset>

    <template v-if="selectedCohort">
      <UiProgress
        :class="$style.progress"
        :label="`Занято ${selectedCohort.enrolled} из ${selectedCohort.capacity} мест`"
        :value="occupancyPercentage"
        :expected="0"
      />
      <UiButton
        :class="$style.enrollButton"
        :label="availablePlaces ? `Записаться на поток #${selectedCohort.number}` : 'Мест нет'"
        :disabled="!availablePlaces"
        @click="emit('enroll', selectedCohort)"
      />
      <p :class="$style.description">
        Урок 01 откроется {{ selectedCohort.firstLessonDate }}. Остальные — по очереди и по расписанию потока.
      </p>
    </template>
  </aside>
</template>

<style module>
.enrollment {
  position: sticky;
  top: 32px;
  display: grid;
  align-self: start;
  gap: 12px;
  padding: 20px;
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.cohorts {
  display: grid;
  min-width: 0;
  gap: 12px;
  margin: 0;
  padding: 0;
  border: 0;
}

.cohorts .title {
  margin-bottom: 12px;
  padding: 0;
  font: var(--label-font);
}

.option {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 12px;
  border: 1px solid var(--color-border);
  border-radius: 16px;
  background: var(--color-page);
  cursor: pointer;
}

.option:hover {
  border-color: var(--color-border-strong);
}

.option .radio {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
  margin: 0;
  accent-color: var(--color-accent-strong);
}

.option .radio:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}

.selected {
  border-color: var(--color-accent);
  background: var(--color-accent-light);
}

.cohortDetails {
  min-width: 0;
  flex-grow: 1;
}

.cohortDetails .cohortTitle {
  margin: 0;
  font: var(--label-font);
}

.cohortDetails .dates {
  margin: 4px 0 0;
  color: var(--color-muted);
  font: var(--caption-font);
  white-space: nowrap;
}

.option .places {
  flex-shrink: 0;
  margin: 0;
  color: var(--color-muted);
  font: var(--caption-font);
}

.enrollment .progress {
  width: 100%;
}

.enrollment .enrollButton {
  width: 100%;
}

.enrollment .description {
  margin: 0;
  color: var(--color-muted);
  font: var(--caption-font);
  text-align: center;
}
</style>
