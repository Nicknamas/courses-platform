<script setup lang="ts">
import type { UserDto } from '../../../generated/courses-api'
import HeaderLayout from './HeaderLayout.vue'

defineProps<{
  user: UserDto
}>()

const myCoursesLink = {
  label: 'Мои курсы',
  name: 'author-courses',
  activeRoute: 'author-workspace',
}
</script>

<template>
  <HeaderLayout
    :user="user"
    :leading-link="myCoursesLink"
  />
</template>
