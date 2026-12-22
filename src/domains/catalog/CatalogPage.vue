<script setup lang="ts">
import type { Course } from '../../generated/courses-api'
import { categoryListOptions } from '@domains/categories/api/queries'
import { publishedCourseListOptions } from '@domains/course/api/queries'
import { useQuery } from '@tanstack/vue-query'
import { computed, ref, watch } from 'vue'
import { CatalogCategories, CatalogFilters, CatalogResults, CatalogSearch } from './blocks'

type CourseLevel = Course['level']

const { data: categories } = useQuery(categoryListOptions())

const searchText = ref('')
const searchTerm = ref('')

const selectedCategory = ref('all')
const selectedLevels = ref<CourseLevel[]>([])

const currentPage = ref(1)

const { data: catalog } = useQuery(computed(() => publishedCourseListOptions({
  page: currentPage.value,
  categoryId: selectedCategory.value === 'all'
    ? undefined
    : selectedCategory.value,
  search: searchTerm.value || undefined,
  levels: selectedLevels.value.length ? selectedLevels.value : undefined,
})))

const publishedCourses = computed(() => catalog.value?.courses.filter(course => course.is_published) ?? [])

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

function handleSearch() {
  searchTerm.value = searchText.value.trim()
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
      :counts="catalog?.categoryCounts ?? {}"
    />
    <div :class="$style.content">
      <CatalogFilters
        v-model="selectedLevels"
        :counts="catalog?.levelCounts ?? {}"
        @reset="resetFilters"
      />
      <CatalogResults
        v-if="catalog"
        :courses="publishedCourses"
        :category-names="categoryNames"
        :result-count="catalog.total"
        :page="currentPage"
        :total-pages="catalog.totalPages"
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
