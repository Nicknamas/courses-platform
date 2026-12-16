<script setup lang="ts">
import type { Course } from '../../../../generated/courses-api/types.gen'
import { UiButton, UiIcon } from '@ui-kit'
import { courseLevelLabels } from '../../../course/model/level'

type CourseLevel = Course['level']

interface Props {
  counts: Partial<Record<CourseLevel, number>>
}

interface Emits {
  reset: []
}

const { counts } = defineProps<Props>()
const emit = defineEmits<Emits>()
const selected = defineModel<CourseLevel[]>({ required: true })

const courseLevels: CourseLevel[] = ['Junior', 'Middle', 'Senior']
</script>

<template>
  <aside :class="$style.filters">
    <div :class="$style.filterHeader">
      <div :class="$style.filterHeading">
        <UiIcon
          name="filter"
          :size="20"
        />
        <p :class="$style.filterTitle">
          Фильтры
        </p>
      </div>
      <UiButton
        :class="$style.reset"
        label="Сбросить"
        variant="ghost"
        size="s"
        @click="emit('reset')"
      />
    </div>
    <fieldset :class="$style.levels">
      <legend :class="$style.legend">
        Уровень
      </legend>
      <label
        v-for="level in courseLevels"
        :key="level"
        :class="$style.level"
      >
        <input
          v-model="selected"
          :class="$style.checkbox"
          :value="level"
          type="checkbox"
        >
        <p :class="$style.levelName">
          {{ courseLevelLabels[level] }}
        </p>
        <p :class="$style.levelCount">
          {{ counts[level] ?? 0 }}
        </p>
      </label>
    </fieldset>
  </aside>
</template>

<style module>
.filters {
  padding: 16px 24px 24px;
  border-radius: 24px;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.filterHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--color-border);
}

.filterHeading {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filterHeading .filterTitle {
  margin: 0;
  font: var(--heading-three-font);
}

.filterHeader .reset {
  padding: 0;
}

.levels {
  display: grid;
  min-width: 0;
  gap: 8px;
  margin: 20px 0 0;
  padding: 0;
  border: 0;
}

.levels .legend {
  margin-bottom: 12px;
  padding: 0;
  font: var(--label-font);
}

.level {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.level .checkbox {
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: var(--color-accent-strong);
  cursor: pointer;
}

.level .checkbox:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}

.level .levelName {
  margin: 0;
  color: var(--color-body);
  font: var(--body-small-font);
}

.level .levelCount {
  margin: 0;
  color: var(--color-muted);
  font: var(--caption-font);
}
</style>
