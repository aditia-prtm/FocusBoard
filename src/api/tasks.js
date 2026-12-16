import { supabase } from '../lib/supabaseClient.js'

export async function listTasks(projectId) {
  const { data, error } = await supabase
    .from('tasks')
    .select('*, subtasks(id, is_done)')
    .eq('project_id', projectId)
    .order('position', { ascending: true })

  if (error) throw error
  return data
}

export async function listDashboardTasks() {
  const { data, error } = await supabase
    .from('tasks')
    .select('*, projects(id, name, color)')
    .neq('status', 'done')
    .order('position', { ascending: true })

  if (error) throw error
  return data
}

export async function createTask({
  project_id,
  title,
  description = null,
  status = 'todo',
  priority = 'medium',
  due_date = null,
  position,
}) {
  const { data, error } = await supabase
    .from('tasks')
    .insert({
      project_id,
      title: title.trim(),
      description: description?.trim() || null,
      status,
      priority,
      due_date,
      position,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateTask(id, updates) {
  const payload = { ...updates }
  if (typeof payload.title === 'string') {
    payload.title = payload.title.trim()
  }
  if ('description' in payload) {
    payload.description = payload.description?.trim() || null
  }
  if ('due_date' in payload) {
    payload.due_date = payload.due_date || null
  }

  const { data, error } = await supabase
    .from('tasks')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteTask(id) {
  const { error } = await supabase.from('tasks').delete().eq('id', id)
  if (error) throw error
}
