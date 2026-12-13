<script setup lang="ts">
import { UiAvatar, UiButton, UiIcon, UiLogo } from '@ui-kit'
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const links = [
  {
    label: 'Каталог',
    to: { name: 'catalog' },
  },
]

const student = {
  userName: 'Алексей К.',
  userRole: 'Слушатель',
  initials: 'АК',
}

const isStudentHeader = computed(() => route.meta.studentHeader === true)
</script>

<template>
  <header :class="$style.header">
    <RouterLink
      :to="{ name: 'home' }"
      :class="$style.home"
    >
      <UiLogo />
    </RouterLink>
    <nav
      :class="$style.navigation"
    >
      <RouterLink
        v-for="link in links"
        :key="link.to.name"
        :to="link.to"
        :class="$style.link"
        :active-class="$style.active"
      >
        {{ link.label }}
      </RouterLink>
    </nav>
    <div :class="$style.actions">
      <template v-if="!isStudentHeader">
        <UiButton
          label="Войти"
          variant="ghost"
          :to="{ name: 'login' }"
        />
        <UiButton
          :class="$style.registration"
          label="Регистрация"
          :to="{ name: 'register' }"
        />
      </template>
      <button
        v-else
        :class="$style.user"
        type="button"
      >
        <UiAvatar
          :initials="student.initials"
        />
        <div :class="$style.userDetails">
          <p :class="$style.userName">
            {{ student.userName }}
          </p>
          <p :class="$style.userRole">
            {{ student.userRole }}
          </p>
        </div>
        <UiIcon
          name="chevronDown"
          :size="16"
        />
      </button>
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
.link:focus-visible,
.user:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
}

.actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
}

.registration {
  padding: 0 20px;
}

.user {
  display: flex;
  max-width: 240px;
  align-items: center;
  gap: 10px;
  padding: 6px 12px 6px 6px;
  border: 0;
  border-radius: 999px;
  color: var(--color-muted);
  background: var(--color-subtle);
  text-align: left;
  cursor: pointer;
}

.user:hover {
  background: var(--color-hover);
}

.userDetails {
  display: grid;
  min-width: 0;
}

.userDetails .userName,
.userDetails .userRole {
  overflow: hidden;
  margin: 0;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.userDetails .userName {
  color: var(--color-text);
  font: var(--label-font);
}

.userDetails .userRole {
  font: var(--caption-font);
}
</style>
