import { NextResponse } from 'next/server'
import { getSupabaseAdmin, isDemo } from '@/lib/supabase'
import { demoOnly, isAdmin, serverError, unauthorised } from '@/lib/session'
import { isMode } from '@/lib/validate'

export async function PATCH(request: Request) {
  if (isDemo) return demoOnly()
  if (!(await isAdmin())) return unauthorised()
  const body = await request.json().catch(() => null)
  if (!isMode(body?.mode)) return NextResponse.json({ error: 'Invalid mode' }, { status: 400 })
  const { error } = await getSupabaseAdmin().from('settings').update({ mode: body.mode }).eq('id', 1)
  return error ? serverError(error) : NextResponse.json({ ok: true })
}
