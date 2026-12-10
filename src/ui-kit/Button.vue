<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import { RouterLink } from 'vue-router'

interface Props {
  label?: string
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'm' | 's'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  to?: RouteLocationRaw
}

const {
  label = 'Кнопка',
  variant = 'primary',
  size = 'm',
  disabled = false,
  type = 'button',
  to,
} = defineProps<Props>()
</script>

<template>
  <component
    :is="to && !disabled ? RouterLink : 'button'"
    :class="[
      $style.button,
      $style[`button${variant[0].toUpperCase() + variant.slice(1)}`],
      $style[`button${size === 'm' ? 'Medium' : 'Small'}`],
    ]"
    v-bind="to && !disabled ? { to } : { disabled, type }"
  >
    <span
      v-if="$slots.leading"
      :class="$style.icon"
    >
      <slot name="leading" />
    </span>
    <span>{{ label }}</span>
    <span
      v-if="$slots.trailing"
      :class="$style.icon"
    >
      <slot name="trailing" />
    </span>
  </component>
</template>

<style module>
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid transparent;
  border-radius: 999px;
  font: var(--label-font);
  cursor: pointer;
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    color 160ms ease,
    box-shadow 160ms ease;
}

.buttonMedium {
  min-height: 44px;
  padding: 0 16px;
}

.buttonSmall {
  min-height: 36px;
  padding: 0 16px;
}

.buttonPrimary {
  color: var(--color-on-accent);
  background: var(--color-accent-strong);
}

.buttonPrimary:hover:not(:disabled) {
  background: var(--color-accent-deep);
}

.buttonSecondary {
  color: var(--color-text);
  background: var(--color-surface);
  border-color: var(--color-border-strong);
}

.buttonSecondary:hover:not(:disabled) {
  background: var(--color-page);
}

.buttonGhost {
  color: var(--color-accent-deep);
  background: transparent;
}

.buttonGhost:hover:not(:disabled) {
  background: var(--color-accent-light);
}

.buttonDanger {
  color: var(--color-on-accent);
  background: var(--color-danger);
}

.button:focus-visible {
  outline: 3px solid color-mix(in srgb, var(--color-accent) 35%, transparent);
  outline-offset: 2px;
}

.button:disabled {
  color: var(--color-muted);
  background: var(--color-hover);
  border-color: transparent;
  cursor: not-allowed;
}

.icon {
  display: inline-flex;
  width: 18px;
  height: 18px;
  align-items: center;
  justify-content: center;
}

.buttonSmall .icon {
  width: 16px;
  height: 16px;
}
</style>
