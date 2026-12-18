import { createClient } from '@supabase/supabase-js'

// Without a database the app runs as a read-only demo on bundled data.
export const isDemo = !process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY

// The service role key bypasses row level security: server code only.
export function getSupabaseAdmin() {
  return createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
}
