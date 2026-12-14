<script setup lang="ts">
import { UiButton } from '@ui-kit'
import { onBeforeUnmount, onMounted, useId, useTemplateRef } from 'vue'

interface Props {
  title: string
}

const { title } = defineProps<Props>()

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')

const titleId = useId()
const descriptionId = useId()

onMounted(() => {
  dialog.value?.showModal()
})

onBeforeUnmount(() => {
  dialog.value?.close()
})
</script>

<template>
  <dialog
    ref="dialog"
    :class="$style.dialog"
    :aria-labelledby="titleId"
    :aria-describedby="descriptionId"
    @cancel.prevent="emit('cancel')"
  >
    <form @submit.prevent="emit('confirm')">
      <h2 :id="titleId">
        {{ title }}
      </h2>
      <p :id="descriptionId">
        Это действие нельзя отменить.
      </p>
      <div :class="$style.actions">
        <UiButton
          label="Отмена"
          variant="secondary"
          autofocus
          @click="emit('cancel')"
        />
        <UiButton
          label="Удалить"
          variant="danger"
          type="submit"
        />
      </div>
    </form>
  </dialog>
</template>

<style module>
.dialog {
  width: min(440px, calc(100% - 32px));
  padding: 24px;
  border: 0;
  border-radius: 24px;
  color: var(--color-text);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.dialog::backdrop {
  background: rgb(0 0 0 / 40%);
}

.dialog h2 {
  margin: 0;
  font: var(--heading-three-font);
  overflow-wrap: anywhere;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 20px;
}
</style>
