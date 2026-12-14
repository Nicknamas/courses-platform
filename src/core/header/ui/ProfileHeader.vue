<script setup lang="ts">
import type { UserDto } from '../../../generated/courses-api'
import HeaderLayout from './HeaderLayout.vue'

defineProps<{
  user?: UserDto
}>()
</script>

<template>
  <HeaderLayout :user="user" />
</template>
