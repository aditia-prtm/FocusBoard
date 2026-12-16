import { supabase } from '../lib/supabaseClient.js'

export async function listSubtasks(taskId) {
  const { data, error } = await supabase
    .from('subtasks')
    .select('*')
    .eq('task_id', taskId)
    .order('position', { ascending: true })

  if (error) throw error
  return data
}

export async function createSubtask({ task_id, title, position }) {
  const { data, error } = await supabase
    .from('subtasks')
    .insert({
      task_id,
      title: title.trim(),
      position,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateSubtask(id, updates) {
  const payload = { ...updates }
  if (typeof payload.title === 'string') {
    payload.title = payload.title.trim()
  }

  const { data, error } = await supabase
    .from('subtasks')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteSubtask(id) {
  const { error } = await supabase.from('subtasks').delete().eq('id', id)
  if (error) throw error
}
