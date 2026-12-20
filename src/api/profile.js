import { supabase } from '../lib/supabaseClient.js'

export async function getProfile() {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError || !user) {
    throw userError || new Error('Pengguna tidak terautentikasi.')
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle()

  if (error) {
    // Jika tabel profiles belum dimigrasi di Supabase, kembalikan fallback dari metadata auth
    if (error.code === '42P01' || error.message?.includes('profiles')) {
      return {
        user_id: user.id,
        full_name: user.user_metadata?.full_name || '',
        role_title: '',
        bio: '',
        daily_goal_minutes: 120,
        avatar_color: '#6c5ce7',
        _needsMigration: true,
      }
    }
    throw error
  }

  if (data) return data

  return {
    user_id: user.id,
    full_name: user.user_metadata?.full_name || '',
    role_title: '',
    bio: '',
    daily_goal_minutes: 120,
    avatar_color: '#6c5ce7',
  }
}

export async function updateProfile({
  full_name,
  role_title,
  bio,
  daily_goal_minutes,
  avatar_color,
}) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError || !user) {
    throw userError || new Error('Pengguna tidak terautentikasi.')
  }

  const trimmedName = full_name?.trim() || null

  const { data, error } = await supabase
    .from('profiles')
    .upsert(
      {
        user_id: user.id,
        full_name: trimmedName,
        role_title: role_title?.trim() || null,
        bio: bio?.trim() || null,
        daily_goal_minutes,
        avatar_color: avatar_color || '#6c5ce7',
      },
      { onConflict: 'user_id' }
    )
    .select()
    .single()

  if (error) throw error

  // Sinkronkan nama tampilan ke user_metadata Supabase Auth
  await supabase.auth.updateUser({
    data: { full_name: trimmedName || '' },
  })

  return data
}
