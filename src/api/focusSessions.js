import { supabase } from '../lib/supabaseClient.js'

export async function createFocusSession({
  task_id,
  duration_minutes,
  started_at,
}) {
  const { data, error } = await supabase
    .from('focus_sessions')
    .insert({
      task_id,
      duration_minutes,
      started_at,
    })
    .select()
    .single()

  if (error) throw error
  return data
}
