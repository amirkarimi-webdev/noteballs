// import { defineStore } from 'pinia'
// import { computed, ref } from 'vue'
// import { supabase } from '@/lib/supabase'

// export const useStoreNotes = defineStore('useNotes', () => {
//   /*
//         stats
//     */
//   const notes = ref([
//     // {
//     //   id: 'id1',
//     //   content:
//     //     'Lorem ipsum dolor, sit amet consectetur adipisicing elit Sed mollitia perferendis suscipit modi, debitis voluptates! eosdolorem id officia... ',
//     // },
//     // {
//     //   id: 'id2',
//     //   content:
//     //     'quia impedit est quasi voluptatem adipisci laboriosam voluptas doloremque, suscipit modi, debitis voluptates! Necessitatibus.',
//     // },
//   ])
//   const loading = ref(false)
//   const error = ref(null)

//   /*
//     actions -> function()s
//   */
//  const fetchNotes =  async  ()=> {
//     loading.value = true
//     error.value = null

//     try {
//       const { data, error: supabaseError } = await supabase
//         .from('notes')
//         .select('id, content, created_at, updated_at')
//         .order('created_at', { ascending: false }) // جدیدترین اول

//       if (supabaseError) throw supabaseError

//       notes.value = data || []
//     } catch (err: any) {
//       console.error('خطا در گرفتن یادداشت‌ها:', err)
//       error.value = err.message || 'خطا در بارگذاری یادداشت‌ها'
//     } finally {
//       loading.value = false
//     }
//   }

//   const addNote = (addNewNotes: string) => {
//     const id = Date.now().toString()

//     const note = {
//       id,
//       content: addNewNotes,
//     }

//     notes.value.unshift(note)
//   }

//   const deleteNote = (idToDelete: string) => {
//     notes.value = notes.value.filter((note) => note.id !== idToDelete)
//   }

//   const updateNotes = (id: string, content: string) => {
//     const index = notes.value.findIndex((note) => note.id === id)
//     if (index !== -1) {
//       notes.value[index]!.content = content
//     }
//   }

//   /*
//     getters -> computed()s
//   */

//   function getNoteContent(id: string) {
//     return computed(() => {
//       const note = notes.value.find((n) => n.id === id)
//       return note?.content || ''
//     })
//   }

//   const totalNotesCount = computed(() => {
//     return notes.value.length
//   })

//   const totalCharacterCount = computed(() => {
//     let count = 0
//     notes.value.forEach((note) => (count += note.content.length))
//     return count
//   })

//   return {
//     notes,
//     addNote,
//     deleteNote,
//     getNoteContent,
//     updateNotes,
//     totalNotesCount,
//     totalCharacterCount,
//     fetchNotes,
//   }
// })

/*
ref()s become state properties
computed()s become getters
function()s become actions
*/
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { supabase } from '@/lib/supabase'

interface Note {
  id: string
  user_id: string
  content: string | null
  created_at: string
  updated_at: string
  isOptimistic?: boolean // اختیاری - برای تشخیص یادداشت موقت
}

export const useStoreNotes = defineStore('notes', () => {
  const notes = ref<Note[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const fetchNotes = async () => {
    loading.value = true
    error.value = null

    try {
      const { data, error: supabaseError } = await supabase
        .from('notes')
        .select('id, user_id, content, created_at, updated_at')
        .order('created_at', { ascending: false })

      if (supabaseError) throw supabaseError

      notes.value = (data || []) as Note[]
      console.log('داده‌های دریافتی:', notes.value)
      console.log('تعداد:', notes.value.length)
    } catch (err) {
      console.error('خطا در fetchNotes:', err)
      error.value = err instanceof Error ? err.message : 'خطا در بارگذاری یادداشت‌ها'
    } finally {
      loading.value = false
    }
  }

  const addNote = async (newContent: string) => {
    if (!newContent.trim()) return

    const tempId = crypto.randomUUID()

    const optimisticNote: Note = {
      id: tempId,
      content: newContent,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      user_id: 'pending',
      isOptimistic: true, // پرچم برای تشخیص یادداشت موقت
    }

    // ۱. فوراً به لیست اضافه می‌کنیم (optimistic UI)
    notes.value.unshift(optimisticNote)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      const userId = user?.id || null

      const { data, error: insertError } = await supabase
        .from('notes')
        .insert({
          content: newContent,
          user_id: userId,
        })
        .select()
        .single()

      if (insertError) throw insertError

      // ۲. جایگزین کردن یادداشت موقت با نسخه واقعی از سرور
      if (data) {
        const index = notes.value.findIndex((n) => n.id === tempId)
        if (index !== -1) {
          notes.value[index] = {
            ...data,
            isOptimistic: false,
          }
        }
      }
    } catch (err: any) {
      console.error('خطا در ذخیره یادداشت:', err)
      // rollback: حذف یادداشت موقت در صورت خطا
      notes.value = notes.value.filter((n) => n.id !== tempId)
      error.value = 'ذخیره نشد – لطفاً دوباره امتحان کنید'
    }
  }

  const deleteNote = async (idToDelete: string) => {
    // پیدا کردن یادداشت برای rollback در صورت خطا
    const noteToDelete = notes.value.find((n) => n.id === idToDelete)
    if (!noteToDelete) return

    // ۱. فوراً از لیست حذف می‌کنیم (optimistic)
    const originalNotes = [...notes.value]
    notes.value = notes.value.filter((n) => n.id !== idToDelete)

    try {
      const { error } = await supabase.from('notes').delete().eq('id', idToDelete)

      if (error) {
        throw error
      }

      // اگر موفق بود، دیگر کاری نمی‌کنیم
      // realtime هم تأیید می‌کند (ولی معمولاً لازم نیست)
    } catch (err: any) {
      console.error('خطا در حذف یادداشت:', err)

      // rollback: برگرداندن لیست به حالت قبل
      notes.value = originalNotes

      error.value = 'حذف انجام نشد – لطفاً دوباره امتحان کنید'
    }
  }

  // تغییر نام تابع به updateNote (تک یادداشت)
  const updateNote = async (id: string, newContent: string) => {
    if (!newContent?.trim()) return

    const index = notes.value.findIndex((n) => n.id === id)
    if (index === -1) return

    // از اینجا مطمئن هستیم note وجود دارد
    const note = notes.value[index]!

    const originalNote = { ...note }
    const previousUpdatedAt = note.updated_at

    // optimistic
    notes.value[index] = {
      ...note,
      content: newContent,
      updated_at: new Date().toISOString(),
    }

    try {
      const { error } = await supabase.from('notes').update({ content: newContent }).eq('id', id)

      if (error) throw error
    } catch (err: any) {
      console.error('خطا در ویرایش:', err)
      notes.value[index] = {
        ...originalNote,
        updated_at: previousUpdatedAt,
      }
      error.value = 'ویرایش ناموفق بود'
    }
  }

  const setupRealtime = () => {
    const channel = supabase
      .channel('public:notes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'notes' }, (payload) => {
        console.log('Realtime payload:', payload)

        const { eventType, new: newRecord, old: oldRecord } = payload

        if (eventType === 'INSERT' && newRecord) {
          // چک می‌کنیم آیا این یادداشت قبلاً با optimistic اضافه شده یا نه
          const existingIndex = notes.value.findIndex((n) => n.id === newRecord.id)

          if (existingIndex !== -1) {
            // اگر وجود داشت → فقط جایگزین می‌کنیم (به‌روزرسانی نسخه واقعی)
            notes.value[existingIndex] = {
              ...newRecord,
              isOptimistic: false,
            } as Note
          } else {
            // اگر وجود نداشت → اضافه جدید است (مثلاً از دستگاه دیگر)
            notes.value.unshift(newRecord as Note)
          }
        } else if (eventType === 'UPDATE' && newRecord?.id) {
          const index = notes.value.findIndex((n) => n.id === newRecord.id)
          if (index !== -1) {
            notes.value[index] = { ...notes.value[index], ...newRecord } as Note
          }
        } else if (eventType === 'DELETE' && oldRecord?.id) {
          notes.value = notes.value.filter((n) => n.id !== oldRecord.id)
        }
      })
      .subscribe((status) => {
        console.log('Subscription status:', status)
      })

    return () => supabase.removeChannel(channel)
  }

  function getNoteContent(id: string) {
    return computed(() => {
      const note = notes.value.find((n) => n.id === id)
      return note?.content || ''
    })
  }

  const totalNotesCount = computed(() => notes.value.length)

  const totalCharacterCount = computed(() => {
    return notes.value.reduce((sum, note) => sum + (note.content?.length || 0), 0)
  })

  return {
    notes,
    loading,
    error,
    fetchNotes,
    addNote,
    deleteNote,
    updateNote,
    getNoteContent,
    totalNotesCount,
    totalCharacterCount,
    setupRealtime,
  }
})
