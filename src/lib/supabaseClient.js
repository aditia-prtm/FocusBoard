import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Environment variable Supabase (VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY) belum diatur di .env'
  )
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
