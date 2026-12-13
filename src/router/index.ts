import type { RouteRecordRaw } from 'vue-router'
import { useCurrentUserId } from '@core/auth/useCurrentUserId'
import {
  createRouter,
  createWebHistory,
} from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../domains/auth/LoginPage.vue'),
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../domains/auth/RegisterPage.vue'),
  },
  {
    path: '/',
    component: () => import('@core/root'),
    children: [
      {
        path: '',
        name: 'home',
        redirect: { name: 'catalog' },
      },
      {
        path: 'profile',
        name: 'profile',
        meta: { requiresAuth: true },
        component: () => import('../domains/profile/ProfilePage.vue'),
      },
      {
        path: 'users',
        name: 'users',
        meta: { requiresAuth: true },
        component: () => import('../domains/users/UsersPage.vue'),
      },
      {
        path: 'catalog',
        children: [
          {
            path: '',
            name: 'catalog',
            component: () => import('../domains/catalog/CatalogPage.vue'),
          },
          {
            path: ':courseId',
            name: 'course',
            component: () => import('../domains/course/CoursePage.vue'),
            props: true,
          },
        ],
      },
    ],
  },
]

export const router = createRouter({
  history: createWebHistory(
    import.meta.env.BASE_URL,
  ),
  routes,
})

router.beforeEach((to) => {
  if (to.meta.requiresAuth === true && !useCurrentUserId()) {
    return {
      name: 'login',
      query: { redirect: to.fullPath },
    }
  }
})
