<script setup lang="ts">
import { getAccessToken } from '@core/auth/accessToken'
import { useCurrentUserId } from '@core/auth/useCurrentUserId'
import { usersCurrentOptions } from '@domains/users/api/queries'
import { useQuery } from '@tanstack/vue-query'
import { computed } from 'vue'
import AdminHeader from './ui/AdminHeader.vue'
import AuthorHeader from './ui/AuthorHeader.vue'
import GuestHeader from './ui/GuestHeader.vue'
import ProfileHeader from './ui/ProfileHeader.vue'

const hasAccessToken = Boolean(getAccessToken())
const { data: user, isSuccess } = useQuery(usersCurrentOptions(useCurrentUserId()))
const currentUser = computed(() => isSuccess.value ? user.value : undefined)
</script>

<template>
  <GuestHeader v-if="!hasAccessToken" />
  <AuthorHeader
    v-else-if="currentUser?.role === 'Author'"
    :user="currentUser"
  />
  <AdminHeader
    v-else-if="currentUser?.role === 'Admin'"
    :user="currentUser"
  />
  <ProfileHeader
    v-else
    :user="currentUser"
  />
</template>
