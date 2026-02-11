<template>
  <div class="card p-4" :class="`has-background-${bgColor}`">
    <label v-if="label" class="label has-text-white">{{ label }}</label>

    <div class="field">
      <div class="control">
        <textarea
          v-model="content"
          ref="textareaRef"
          class="textarea"
          :placeholder="placeholder"
          v-autofocus
          :maxlength="maxlength"
          rows="4"
        ></textarea>
      </div>
    </div>

    <div class="field is-grouped is-grouped-right">
      <div class="control">
        <slot name="buttons" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { vAutofocus } from '@/directives/vAutofocus'

// استفاده از defineModel (روش مدرن و تمیز در Vue 3)
const content = defineModel<string>({ required: true })

// props با تایپ دقیق‌تر
const props = withDefaults(
  defineProps<{
    bgColor?: 'success' | 'primary' | 'link' | 'info' | 'warning' | 'danger' | 'white' | 'dark'
    placeholder?: string
    label?: string
    maxlength?: number
  }>(),
  {
    bgColor: 'success',
    placeholder: 'Type something...',
    maxlength: 2000, // مقدار منطقی‌تر برای یادداشت
  },
)

// ref برای دسترسی به textarea و متد focus
const textareaRef = ref<HTMLTextAreaElement | null>(null)

const focusTextarea = () => {
  textareaRef.value?.focus()
}

// expose کردن متد برای استفاده در parent
defineExpose({
  focusTextarea,
})
</script>
