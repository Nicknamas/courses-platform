<script setup lang="ts">
import type { LessonLink } from '../../model/lesson'
import { UiButton, UiIcon } from '@ui-kit'

const { previous, next } = defineProps<{
  previous?: LessonLink
  next?: LessonLink
}>()
</script>

<template>
  <footer
    v-if="previous || next"
    :class="$style.footer"
  >
    <UiButton
      v-if="previous"
      :class="$style.previous"
      :label="`Урок ${previous.number}`"
      variant="secondary"
      :to="previous.to"
    >
      <template #leading>
        <UiIcon
          name="chevronLeft"
          :size="16"
        />
      </template>
    </UiButton>
    <UiButton
      v-if="next"
      :class="$style.next"
      :label="`К уроку ${next.number}`"
      :to="next.to"
    >
      <template #trailing>
        <UiIcon
          name="chevronRight"
          :size="16"
        />
      </template>
    </UiButton>
  </footer>
</template>

<style module>
.footer {
  display: grid;
  min-height: 72px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: 16px;
  padding: 12px 32px;
  border-top: 1px solid var(--color-border);
  background: var(--color-surface);
}

.footer .previous {
  justify-self: start;
  padding-inline: 22px;
}

.footer .next {
  grid-column: 2;
  justify-self: end;
  padding-inline: 22px;
}
</style>
