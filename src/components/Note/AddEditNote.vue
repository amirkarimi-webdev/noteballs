<template>
  <div class="card p-4" :class="`has-background-${bgColor}`">
    <label v-if="label" class="label has-text-white">{{ label }}</label>
    <div class="field">
      <div class="control">
        <textarea
          :value="modelValue"
          @input="$emit('update:modelValue', $event.target.value)"
          ref="textareaRef"
          class="textarea"
          :placeholder="placeholder"
          v-autofocus
          maxlength="100"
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

<script setup>
import { ref } from 'vue'
import { vAutofocus } from '@/directives/vAutofocus'

/*
    props
  */
const props = defineProps({
  modelValue: {
    type: String,
    requierd: true,
  },
  bgColor: {
    type: String,
    default: 'success',
  },
  placeholder: {
    type: String,
    default: 'Type somthing...',
  },
  label: {
    type: String,
  },
})

/*
emits
*/
const emit = defineEmits(['update:modelValue'])

/*
  focusTextarea
*/
const textareaRef = ref(null)

const focusTextarea = () => {
  textareaRef.value.focus()
}

defineExpose({ focusTextarea })
</script>
