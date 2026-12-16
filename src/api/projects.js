import { supabase } from '../lib/supabaseClient.js'

export async function listProjects(includeArchived = false) {
  let query = supabase.from('projects').select('*')

  if (!includeArchived) {
    query = query.eq('is_archived', false)
  }

  const { data, error } = await query
    .order('is_archived', { ascending: true })
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}

export async function getProject(id) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data
}

export async function createProject({ name, description, color }) {
  const { data, error } = await supabase
    .from('projects')
    .insert({
      name: name.trim(),
      description: description?.trim() || null,
      color,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateProject(id, updates) {
  const payload = { ...updates }
  if (typeof payload.name === 'string') {
    payload.name = payload.name.trim()
  }
  if ('description' in payload) {
    payload.description = payload.description?.trim() || null
  }

  const { data, error } = await supabase
    .from('projects')
    .update(payload)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteProject(id) {
  const { error } = await supabase.from('projects').delete().eq('id', id)
  if (error) throw error
}
