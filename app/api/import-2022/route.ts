import { NextResponse } from 'next/server'
import { getSupabaseAdmin, isDemo } from '@/lib/supabase'
import { demoOnly, isAdmin, serverError, unauthorised } from '@/lib/session'
import { MATCHES_2022 } from '@/lib/fixtures-2022'
import { detectFines } from '@/lib/fines'

export async function POST() {
  if (isDemo) return demoOnly()
  if (!(await isAdmin())) return unauthorised()
  const db = getSupabaseAdmin()

  const { data: players, error: playersError } = await db.from('players').select('name, teams')
  if (playersError) return serverError(playersError)
  if (!players.length) return NextResponse.json({ error: 'No players set up' }, { status: 400 })

  // Only the replayed matches are cleared, so importing twice never touches live fines.
  const { error: clearError } = await db.from('fines').delete().like('match_id', '2022-%')
  if (clearError) return serverError(clearError)

  const fines = MATCHES_2022.flatMap(m => detectFines(m, players))
  if (fines.length) {
    const { error } = await db.from('fines').insert(fines.map(f => ({ ...f, notified: true })))
    if (error) return serverError(error)
  }
  return NextResponse.json({ finesInserted: fines.length, fixturesProcessed: MATCHES_2022.length })
}
