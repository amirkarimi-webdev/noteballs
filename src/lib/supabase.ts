// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'متغیرهای Supabase تعریف نشده‌اند.\n' +
      'لطفاً VITE_SUPABASE_URL و VITE_SUPABASE_ANON_KEY را در فایل .env.local تنظیم کنید.',
  )
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    storageKey: 'noteballs-auth', // می‌تونی اسم دلخواه بذاری
  },
})
