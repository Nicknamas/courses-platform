<script setup lang="ts">
import type { UserDto } from '../../../generated/courses-api'
import { userRoleLabels } from '@domains/users/model/role'
import { UiAvatar, UiIcon } from '@ui-kit'
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps<{
  user?: UserDto
}>()

const userName = computed(() => props.user
  ? `${props.user.firstName} ${props.user.lastName.slice(0, 1)}.`
  : 'Профиль')
const initials = computed(() => props.user
  ? `${props.user.firstName.slice(0, 1)}${props.user.lastName.slice(0, 1)}`
  : undefined)
</script>

<template>
  <RouterLink
    :class="$style.user"
    :to="{ name: 'profile' }"
  >
    <UiAvatar
      v-if="initials"
      :initials="initials"
    />
    <div :class="$style.userDetails">
      <p :class="$style.userName">
        {{ userName }}
      </p>
      <p
        v-if="user"
        :class="$style.userRole"
      >
        {{ userRoleLabels[user.role] }}
      </p>
    </div>
    <UiIcon
      name="chevronRight"
      :size="16"
    />
  </RouterLink>
</template>

<style module>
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

.user:focus-visible {
  outline: 3px solid var(--color-accent);
  outline-offset: 3px;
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
