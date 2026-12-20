import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY
)?.trim()

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    'Environment variable Supabase (VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY) belum diatur.'
  )
}

export const supabase = createClient(supabaseUrl, supabaseKey)
