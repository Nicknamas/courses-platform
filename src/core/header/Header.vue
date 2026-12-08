<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
import { UiAvatar, UiButton, UiIcon, UiLogo } from '@ui-kit'
import { RouterLink } from 'vue-router'

interface HeaderLink {
  label: string
  to: RouteLocationRaw
}

interface Props {
  links?: HeaderLink[]
  userName?: string
  userRole?: string
  initials?: string
}

interface Emits {
  login: []
  register: []
  profile: []
}

const { links, userName, userRole, initials } = defineProps<Props>()

const emit = defineEmits<Emits>()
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
        :key="link.label"
        :to="link.to"
        :class="$style.link"
        :active-class="$style.active"
      >
        {{ link.label }}
      </RouterLink>
    </nav>
    <div :class="$style.actions">
      <template v-if="!userName">
        <UiButton
          label="Войти"
          variant="ghost"
          @click="emit('login')"
        />
        <UiButton
          :class="$style.registration"
          label="Регистрация"
          @click="emit('register')"
        />
      </template>
      <button
        v-else
        :class="$style.user"
        type="button"
        @click="emit('profile')"
      >
        <UiAvatar
          :initials="initials"
        />
        <div :class="$style.userDetails">
          <p :class="$style.userName">
            {{ userName }}
          </p>
          <p :class="$style.userRole">
            {{ userRole }}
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
