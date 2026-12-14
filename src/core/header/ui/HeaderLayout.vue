<script setup lang="ts">
import type { UserDto } from '../../../generated/courses-api'
import { UiLogo } from '@ui-kit'
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import HeaderAccount from './HeaderAccount.vue'

const props = defineProps<{
  user?: UserDto
  leadingLink?: {
    label: string
    name: string
    activeRoute?: string
  }
}>()

const route = useRoute()
const isLeadingLinkActive = computed(() => {
  const activeRoute = props.leadingLink?.activeRoute
  return activeRoute !== undefined && route.matched.some(record => record.name === activeRoute)
})
</script>

<template>
  <header :class="$style.header">
    <RouterLink
      :to="{ name: 'home' }"
      :class="$style.home"
    >
      <UiLogo />
    </RouterLink>
    <nav :class="$style.navigation">
      <RouterLink
        v-if="leadingLink"
        :to="{ name: leadingLink.name }"
        :class="[$style.link, isLeadingLinkActive && $style.active]"
        :active-class="$style.active"
      >
        {{ leadingLink.label }}
      </RouterLink>
      <RouterLink
        :to="{ name: 'catalog' }"
        :class="$style.link"
        :active-class="$style.active"
      >
        Каталог
      </RouterLink>
    </nav>
    <div :class="$style.actions">
      <slot name="actions">
        <HeaderAccount :user="user" />
      </slot>
    </div>
  </header>
</template>

<style module>
.header {
  display: flex;
  min-height: 72px;
  align-items: center;
  gap: 32px;
  padding: 0 40px;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);
}

.home {
  display: inline-flex;
  flex-shrink: 0;
  border-radius: 11px;
}

.navigation {
  display: flex;
  min-width: 0;
  flex-grow: 1;
  flex-basis: 0%;
  gap: 4px;
}

.link {
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 999px;
  color: var(--color-body);
  font: var(--label-font);
  white-space: nowrap;
}

.link:hover,
.active {
  color: var(--color-accent-deep);
  background: var(--color-accent-light);
}

.home:focus-visible,
.link:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}

.actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
}

@media (width <= 600px) {
  .header {
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 8px;
    padding: 8px 16px;
  }

  .navigation {
    order: 1;
    flex-basis: 100%;
  }
}
</style>
