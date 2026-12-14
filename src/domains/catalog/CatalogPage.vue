<script setup lang="ts">
import type { Course } from '../../generated/courses-api/types.gen'
import { useQuery } from '@tanstack/vue-query'
import { computed, ref, watch } from 'vue'
import {
  categoriesControllerFindAllOptions,
  coursesControllerFindAllOptions,
} from '../../generated/courses-api/@tanstack/vue-query.gen'
import { CatalogCategories, CatalogFilters, CatalogResults, CatalogSearch } from './blocks'

type CourseLevel = Course['level']

const { data: courses } = useQuery(coursesControllerFindAllOptions({ query: { isPublished: true } }))
const { data: categories } = useQuery(categoriesControllerFindAllOptions())

const searchText = ref('')
const searchTerm = ref('')

const selectedCategory = ref('all')
const selectedLevels = ref<CourseLevel[]>([])

const currentPage = ref(1)

const categoryNames = computed(() => {
  const names = new Map<string, string>()

  for (const category of categories.value ?? []) {
    names.set(category.id, category.name)
  }

  return names
})

const courseCategories = computed(() => [
  { id: 'all', name: 'Все курсы' },
  ...(categories.value ?? []),
])

const categoryCounts = computed(() => {
  const counts: Record<string, number> = {
    all: courses.value?.length ?? 0,
  }

  for (const course of courses.value ?? []) {
    counts[course.category_id] = (counts[course.category_id] ?? 0) + 1
  }

  return counts
})

const levelCounts = computed(() => {
  const counts: Record<CourseLevel, number> = {
    Junior: 0,
    Middle: 0,
    Senior: 0,
  }

  for (const course of courses.value ?? []) {
    counts[course.level] += 1
  }

  return counts
})

function handleSearch() {
  searchTerm.value = searchText.value.trim().toLowerCase()
}

function resetFilters() {
  searchText.value = ''
  searchTerm.value = ''

  selectedCategory.value = 'all'
  selectedLevels.value = []

  currentPage.value = 1
}

function changePage(page: number) {
  currentPage.value = page
}

watch([
  selectedCategory,
  selectedLevels,
  searchTerm,
], () => {
  currentPage.value = 1
})
</script>

<template>
  <main :class="$style.catalog">
    <CatalogSearch
      v-model="searchText"
      @search="handleSearch"
    />
    <CatalogCategories
      v-model="selectedCategory"
      :categories="courseCategories"
      :counts="categoryCounts"
    />
    <div :class="$style.content">
      <CatalogFilters
        v-model="selectedLevels"
        :counts="levelCounts"
        @reset="resetFilters"
      />
      <CatalogResults
        :courses="courses ?? []"
        :category-names="categoryNames"
        :result-count="courses?.length ?? 0"
        :page="currentPage"
        :total-pages="courses?.length ?? 0"
        @change-page="changePage"
        @reset="resetFilters"
      />
    </div>
  </main>
</template>

<style module>
.catalog {
  display: grid;
  width: 1280px;
  gap: 28px;
  margin: 0 auto;
  padding-bottom: 72px;
}

.content {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  align-items: start;
  gap: 24px;
}
</style>
