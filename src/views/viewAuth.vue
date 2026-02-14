<template>
  <div class="auth pa-4">
    <div class="tabs is-centered mb-5">
      <ul>
        <li :class="{ 'is-active': !isRegisterMode }">
          <a @click.prevent="isRegisterMode = false">Login</a>
        </li>
        <li :class="{ 'is-active': isRegisterMode }">
          <a @click.prevent="isRegisterMode = true">Register</a>
        </li>
      </ul>
    </div>

    <div class="card auth-form mx-auto" style="max-width: 420px">
      <div class="card-content">
        <p class="title is-4 has-text-centered mb-5">
          {{ isRegisterMode ? 'Register' : 'Login' }}
        </p>

        <form @submit.prevent="onSubmit">
          <div class="field">
            <label class="label">Email</label>
            <div class="control has-icons-left">
              <input
                v-model="form.email"
                class="input"
                type="email"
                placeholder="example@email.com"
                required
                autocomplete="email"
              />
              <span class="icon is-small is-left">
                <i class="fas fa-envelope"></i>
              </span>
            </div>
          </div>

          <div class="field">
            <label class="label">Password</label>
            <div class="control has-icons-left">
              <input
                v-model="form.password"
                class="input"
                type="password"
                placeholder="password"
                required
                autocomplete="current-password"
              />
              <span class="icon is-small is-left">
                <i class="fas fa-lock"></i>
              </span>
            </div>
          </div>

          <p v-if="errorMessage" class="help is-danger mt-3">
            {{ errorMessage }}
          </p>

          <div class="field is-grouped is-grouped-right mt-5">
            <p class="control">
              <button
                class="button is-primary"
                :class="{ 'is-loading': isLoading }"
                :disabled="isLoading"
                type="submit"
              >
                {{ isRegisterMode ? 'Register' : 'Login' }}
              </button>
            </p>
          </div>
        </form>
        <v-snackbar
          v-model="snackbar.show"
          :color="snackbar.color"
          :timeout="snackbar.timeout"
          location="top"
          variant="flat"
          elevation="24"
        >
          <v-icon left class="mr-2">
            {{ snackbar.color === 'success' ? 'mdi-check-circle' : 'mdi-alert-circle' }}
          </v-icon>
          {{ snackbar.message }}
          <template #actions>
            <v-btn variant="text" @click="snackbar.show = false">Close</v-btn>
          </template>
        </v-snackbar>
      </div>
    </div>
  </div>

  <VerifyEmailModal v-model="showVerifyModal" :email="form.email" @show-snackbar="showSnackbar" />
</template>

<script setup lang="ts">
import VerifyEmailModal from '@/components/Auth/VerifyEmailModal.vue'
import { ref } from 'vue'
import { useStoreAuth } from '@/stores/storeAuth'
import { useRouter } from 'vue-router'

const storeAuth = useStoreAuth()
const router = useRouter()

const isRegisterMode = ref(false)
const isLoading = ref(false)
const errorMessage = ref<string>('')
const successMessage = ref<string>('')
const showVerifyModal = ref(false)

const form = ref({
  email: '',
  password: '',
})

// Snackbar state
const snackbar = ref({
  show: false,
  message: '',
  color: 'success', // یا 'error'
  timeout: 4000, // میلی‌ثانیه
})

const showSnackbar = (
  msg: string,
  color: 'success' | 'error' | 'info' = 'success',
  timeout = 4000,
) => {
  snackbar.value = { show: true, message: msg, color, timeout }
}

const onSubmit = async () => {
  errorMessage.value = ''
  successMessage.value = ''

  if (!form.value.email.trim() || !form.value.password.trim()) {
    errorMessage.value = 'Please enter email and password.'
    return
  }

  if (form.value.password.length < 6) {
    errorMessage.value = 'Password must be at least 6 characters'
    return
  }

  isLoading.value = true

  try {
    if (isRegisterMode.value) {
      await storeAuth.registerUser(form.value)
      showVerifyModal.value = true

      showSnackbar('A verification code has been sent to your email.', 'info', 8000)
      // successMessage.value = 'Registration successful! Moving to notes...'
    } else {
      await storeAuth.loginUser(form.value)
      showSnackbar('Login successful! Redirecting ...', 'success')
      // successMessage.value = 'Successful login! Transferring...'
      setTimeout(() => {
        router.push({ name: 'notes' })
      }, 1800)
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'An error occurred. Please try again.'
    showSnackbar(msg, 'error', 6000)
    errorMessage.value = msg
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.auth-form {
  max-width: 420px;
  margin: 0 auto;
}
</style>
