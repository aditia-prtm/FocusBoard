import { supabase } from '../lib/supabaseClient.js'
import { DEFAULT_BREAK_MIN, DEFAULT_FOCUS_MIN } from '../utils/constants.js'

export async function getSettings() {
  const { data, error } = await supabase
    .from('user_settings')
    .select('*')
    .maybeSingle()

  if (error) throw error
  if (data) return data

  const { data: created, error: insertError } = await supabase
    .from('user_settings')
    .insert({
      focus_minutes: DEFAULT_FOCUS_MIN,
      break_minutes: DEFAULT_BREAK_MIN,
    })
    .select()
    .single()

  if (insertError) throw insertError
  return created
}

export async function updateSettings({ focus_minutes, break_minutes }) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError || !user) {
    throw userError || new Error('Pengguna tidak terautentikasi.')
  }

  const { data, error } = await supabase
    .from('user_settings')
    .upsert(
      {
        user_id: user.id,
        focus_minutes,
        break_minutes,
      },
      { onConflict: 'user_id' }
    )
    .select()
    .single()

  if (error) throw error
  return data
}
