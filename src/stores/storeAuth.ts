import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'

export const useStoreAuth = defineStore('auth', () => {
  // کاربر فعلی (User از supabase یا null)
  const user = ref<User | null>(null)
  const isLoading = ref(false)
  const error = ref<string | null>(null)

  // دریافت کاربر فعلی (در ابتدای اپلیکیشن)
  const getCurrentUser = async () => {
    const {
      data: { user: currentUser },
    } = await supabase.auth.getUser()
    user.value = currentUser
    return currentUser
  }

  // ثبت‌نام با ایمیل و پسورد
  const registerUser = async (credentials: { email: string; password: string }) => {
    isLoading.value = true
    error.value = null

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: credentials.email,
        password: credentials.password,
        options: {
          emailRedirectTo: window.location.origin + '/',
        },
      })

      if (signUpError) throw signUpError

      user.value = data.user
      return data
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Error registering'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // ورود (login)
  const loginUser = async (credentials: { email: string; password: string }) => {
    isLoading.value = true
    error.value = null

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      })

      if (signInError) throw signInError

      user.value = data.user
      return data
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Email or password is incorrect'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // خروج
  const logout = async () => {
    isLoading.value = true
    try {
      const { error: signOutError } = await supabase.auth.signOut()
      if (signOutError) throw signOutError
      user.value = null
    } catch (err: unknown) {
      error.value = err instanceof Error ? err.message : 'Error logout'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  // گوش دادن به تغییرات وضعیت احراز هویت
  supabase.auth.onAuthStateChange((_event, session) => {
    user.value = session?.user ?? null
  })

  const verifyOtp = async (email: string, token: string) => {
    const { error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'signup',
    })
    if (error) throw error
    // اگر موفقیت‌آمیز بود، user رو بروزرسانی کن
    const { data } = await supabase.auth.getUser()
    user.value = data.user
  }

  const resendOtp = async (email: string) => {
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email,
    })
    if (error) throw error
  }

  // در ابتدای استور، کاربر فعلی رو بگیریم
  getCurrentUser()

  return {
    user,
    isLoading,
    error,
    registerUser,
    loginUser,
    logout,
    getCurrentUser,
    verifyOtp,
    resendOtp,
  }
})
