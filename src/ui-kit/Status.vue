<script setup lang="ts">
import UiIcon from './Icon.vue'

interface Props {
  label?: string
  tone?:
    | 'done'
    | 'available'
    | 'review'
    | 'returned'
    | 'waiting'
    | 'overdue'
    | 'behind'
    | 'locked'
}

const { label = 'Пройден', tone = 'done' } = defineProps<Props>()

const statusIcons = {
  done: 'check',
  available: 'play',
  review: 'eye',
  returned: 'returned',
  waiting: 'clock',
  overdue: 'alert',
  behind: 'clock',
  locked: 'lock',
}
</script>

<template>
  <span
    :class="[
      $style.status,
      $style[`status${tone[0].toUpperCase() + tone.slice(1)}`],
    ]"
  >
    <UiIcon
      :name="statusIcons[tone]"
      :size="14"
    />
    {{ label }}
  </span>
</template>

<style module>
.status {
  display: inline-flex;
  min-height: 24px;
  align-items: center;
  gap: 5px;
  padding: 0 9px;
  border-radius: 999px;
  font: var(--label-small-font);
  white-space: nowrap;
}

.statusDone {
  color: var(--color-success);
  background: var(--color-success-light);
}

.statusAvailable {
  color: var(--color-accent-deep);
  background: var(--color-accent-light);
}

.statusReview {
  color: var(--color-review);
  background: var(--color-review-light);
}

.statusBehind {
  color: var(--color-warning);
  background: var(--color-warning-light);
}

.statusReturned {
  color: var(--color-returned);
  background: var(--color-returned-light);
}

.statusOverdue {
  color: var(--color-danger);
  background: var(--color-danger-light);
}

.statusWaiting,
.statusLocked {
  color: var(--color-muted);
  background: var(--color-subtle);
}
</style>
