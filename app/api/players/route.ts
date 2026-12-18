import { NextResponse } from 'next/server'
import { getSupabaseAdmin, isDemo } from '@/lib/supabase'
import { isAdmin, serverError, unauthorised } from '@/lib/session'
import { isMode, parseSquads } from '@/lib/validate'
import { replayFines } from '@/lib/fixtures-2022'

export async function POST(request: Request) {
  if (!isDemo && !(await isAdmin())) return unauthorised()
  const body = await request.json().catch(() => null)
  const squads = isMode(body?.mode) ? parseSquads(body.players, body.mode) : null
  if (!squads) return NextResponse.json({ error: 'Invalid draw' }, { status: 400 })

  // The demo works out the result of a visitor's draw and stores nothing.
  if (isDemo) {
    return NextResponse.json({
      players: squads.map(s => ({ ...s, id: s.name })),
      fines: body.mode === '2022' ? replayFines(squads) : [],
    })
  }

  // One database function, so a failure part way through can't leave the draw half replaced.
  const { error } = await getSupabaseAdmin().rpc('replace_draw', { new_mode: body.mode, squads })
  return error ? serverError(error) : NextResponse.json({ ok: true })
}
