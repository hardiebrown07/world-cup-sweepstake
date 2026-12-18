import { NextResponse } from 'next/server'
import { getSupabaseAdmin, isDemo } from '@/lib/supabase'
import { isAdmin, serverError } from '@/lib/session'
import { DEMO_PLAYERS } from '@/lib/demo-data'
import { replayFines } from '@/lib/fixtures-2022'
import type { AppState } from '@/lib/types'

export const dynamic = 'force-dynamic'

export async function GET() {
  if (isDemo) {
    const state: AppState = { demo: true, isAdmin: false, mode: '2022', players: DEMO_PLAYERS, fines: replayFines(DEMO_PLAYERS) }
    return NextResponse.json(state)
  }
  const db = getSupabaseAdmin()
  const [players, fines, settings] = await Promise.all([
    db.from('players').select('id, name, teams').order('created_at'),
    db.from('fines').select('id, from_player, to_player, off_team, opp_team, fine_type, match_label, detail, match_id').order('created_at', { ascending: false }),
    db.from('settings').select('mode').eq('id', 1).single(),
  ])
  const error = players.error ?? fines.error ?? settings.error
  if (error) return serverError(error)
  return NextResponse.json({
    demo: false, isAdmin: await isAdmin(), mode: settings.data!.mode, players: players.data, fines: fines.data,
  })
}
