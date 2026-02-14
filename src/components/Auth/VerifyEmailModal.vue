<template>
  <v-dialog v-model="internalValue" max-width="420" persistent>
    <v-card class="py-8 px-6 text-center">
      <h3 class="text-h6 mb-4">Account verification</h3>

      <div class="text-body-2 mb-6">
        A 6-digit code has been sent to<strong>{{ email }}</strong
        ><br />
        Please enter the code in the box below.
      </div>

      <v-sheet color="surface" class="pa-4 rounded-lg mb-6">
        <v-otp-input
          v-model="otp"
          length="6"
          type="number"
          variant="solo"
          :disabled="isVerifying"
          @finish="verifyOtp"
        ></v-otp-input>
      </v-sheet>

      <v-btn
        :loading="isVerifying"
        :disabled="isVerifying || otp.length !== 6"
        color="primary"
        size="large"
        class="mb-4"
        block
        @click="verifyOtp"
      >
        code verification
      </v-btn>

      <div class="text-caption">
        Didn't receive the code?
        <a href="#" @click.prevent="resendOtp" class="text-primary">Resend</a>
      </div>

      <v-alert v-if="errorMsg" type="error" density="compact" class="mt-6" icon="mdi-alert-circle">
        {{ errorMsg }}
      </v-alert>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useStoreAuth } from '@/stores/storeAuth'
import { useRouter } from 'vue-router'

const props = defineProps<{
  modelValue: boolean
  email: string
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'show-snackbar', msg: string, color?: 'success' | 'error' | 'info', timeout?: number): void
}>()

const storeAuth = useStoreAuth()
const router = useRouter()

const otp = ref<string>('')
const isVerifying = ref(false)
const errorMsg = ref<string>('')

const internalValue = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})

const verifyOtp = async () => {
  if (otp.value.length !== 6) return

  isVerifying.value = true
  errorMsg.value = ''

  try {
    await storeAuth.verifyOtp(props.email, otp.value) // فرض بر اینه که در storeAuth تعریف شده
    emit('show-snackbar', 'حساب با موفقیت تأیید شد!', 'success')
    internalValue.value = false
    setTimeout(() => {
      router.push({ name: 'notes' })
    }, 1800)
  } catch (err: unknown) {
    errorMsg.value = err instanceof Error ? err.message : 'کد اشتباه است یا منقضی شده'
    emit('show-snackbar', errorMsg.value, 'error', 6000)
  } finally {
    isVerifying.value = false
  }
}

const resendOtp = async () => {
  isVerifying.value = true
  try {
    await storeAuth.resendOtp(props.email) // ← این متد درست کار می‌کنه
    emit('show-snackbar', 'کد جدید ارسال شد', 'info')
  } catch (err: unknown) {
    errorMsg.value = err instanceof Error ? err.message : 'ارسال مجدد ناموفق بود'
    emit('show-snackbar', errorMsg.value, 'error', 6000)
  } finally {
    isVerifying.value = false
  }
}
</script>
