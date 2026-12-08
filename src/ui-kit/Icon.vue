<script setup lang="ts">
import { computed } from 'vue'
import { getSvgIcon, loadIcons } from './model/icons'

interface Props {
  name?: string
  size?: number | string
  width?: number | string
  height?: number | string
}

const props = withDefaults(defineProps<Props>(), {
  name: '',
  size: '',
  width: '',
  height: 'auto',
})

const iconWidth = computed(() => {
  if (props.size) {
    return `${props.size}px`
  }

  if (props.width) {
    return `${props.width}px`
  }

  return 'auto'
})

const iconHeight = computed(() => {
  if (props.size) {
    return `${props.size}px`
  }

  if (props.height !== 'auto') {
    return `${props.height}px`
  }

  return 'auto'
})

loadIcons()
</script>

<template>
  <span
    v-if="getSvgIcon(props.name)"
    :class="$style.icon"
    :style="{
      width: iconWidth,
      height: iconHeight,
    }"
    v-html="getSvgIcon(props.name)"
  />
</template>

<style module>
.icon {
  display: inline-flex;
  flex-shrink: 0;
  color: currentColor;
  line-height: 0;
}

.icon > * {
  width: inherit;
  height: inherit;
}
</style>
