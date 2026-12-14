<script setup lang="ts">
import type { UserDto } from '../../../generated/courses-api'
import HeaderLayout from './HeaderLayout.vue'

defineProps<{
  user: UserDto
}>()

const usersLink = {
  label: 'Пользователи',
  name: 'users',
}
</script>

<template>
  <HeaderLayout
    :user="user"
    :leading-link="usersLink"
  />
</template>
