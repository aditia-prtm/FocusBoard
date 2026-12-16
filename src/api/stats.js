import { supabase } from '../lib/supabaseClient.js'
import { TIMEZONE } from '../utils/constants.js'

export async function getDailyFocus(days = 7) {
  const { data, error } = await supabase.rpc('get_daily_focus', {
    p_days: days,
    p_tz: TIMEZONE,
  })
  if (error) throw error
  return data
}

export async function getFocusByProject(days = 7) {
  const { data, error } = await supabase.rpc('get_focus_by_project', {
    p_days: days,
  })
  if (error) throw error
  return data
}

export async function getCompletedCount(days = 7) {
  const { data, error } = await supabase.rpc('get_completed_count', {
    p_days: days,
  })
  if (error) throw error
  return data
}

export async function getStreak() {
  const { data, error } = await supabase.rpc('get_streak', {
    p_tz: TIMEZONE,
  })
  if (error) throw error
  return data
}
