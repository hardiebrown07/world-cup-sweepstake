import { NextResponse } from 'next/server'
import { getSupabaseAdmin, isDemo } from '@/lib/supabase'
import { demoOnly, serverError, unauthorised } from '@/lib/session'
import { safeEqual } from '@/lib/auth'
import { detectFines, pairKey } from '@/lib/fines'
import { fetchFootball } from '@/lib/football-api'
import { mapTeamName } from '@/lib/teams'
import type { Match, MatchEvent, NewFine } from '@/lib/types'

const FINISHED = ['FT', 'AET', 'PEN']
const IN_PLAY = ['1H', 'HT', '2H', 'ET', 'BT', 'P', 'LIVE']

type ApiFixture = {
  fixture: { id: number; status: { short: string } }
  teams: { home: { name: string }; away: { name: string } }
  goals: { home: number | null; away: number | null }
}
type ApiEvent = { type: string; detail: string; team: { name: string }; player: { name: string }; time: { elapsed: number } }

function toEvents(events: ApiEvent[]): MatchEvent[] {
  return events.flatMap(e => {
    const type = e.type === 'Card' && e.detail === 'Red Card' ? 'red-card'
      : e.type === 'Goal' && e.detail === 'Own Goal' ? 'own-goal' : null
    return type ? [{ type, team: mapTeamName(e.team.name), player: e.player.name, minute: e.time.elapsed } as const] : []
  })
}

async function notify(fine: NewFine): Promise<boolean> {
  const webhook = process.env.GOOGLE_CHAT_WEBHOOK_URL
  if (!webhook) return false
  const icon = { 'red-card': '🟥', 'own-goal': '🤦', hammered: '💀' }[fine.fine_type]
  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: `${icon} *FINE!* ${fine.detail}\n${fine.match_label}\n*${fine.from_player}* owes *${fine.to_player}* a pint 🍺` }),
    })
    return res.ok
  } catch (error) {
    console.error('Chat notification failed', error)
    return false
  }
}

export async function GET(request: Request) {
  if (isDemo) return demoOnly()
  const secret = process.env.CRON_SECRET
  if (!secret || !safeEqual(request.headers.get('authorization') ?? '', `Bearer ${secret}`)) return unauthorised()

  try {
    const db = getSupabaseAdmin()
    const { data: players, error: playersError } = await db.from('players').select('name, teams')
    if (playersError) throw playersError
    if (!players.length) return NextResponse.json({ message: 'No players set up yet' })

    const today = new Date().toISOString().split('T')[0]
    const fixtures: ApiFixture[] = (await fetchFootball(`fixtures?league=1&season=2026&date=${today}`)).response ?? []
    let finesAdded = 0

    for (const f of fixtures) {
      const status = f.fixture.status.short
      if (![...FINISHED, ...IN_PLAY].includes(status)) continue

      const home = mapTeamName(f.teams.home.name)
      const away = mapTeamName(f.teams.away.name)
      const events: ApiEvent[] = (await fetchFootball(`fixtures/events?fixture=${f.fixture.id}`)).response ?? []
      const match: Match = {
        id: String(f.fixture.id), label: `${home} vs ${away}`, home, away,
        homeScore: f.goals.home ?? 0, awayScore: f.goals.away ?? 0,
        finished: FINISHED.includes(status), events: toEvents(events),
      }

      const { data: stored, error: storedError } = await db.from('fines').select('from_player, to_player').eq('match_id', match.id)
      if (storedError) throw storedError
      const alreadyFined = new Set(stored.map(s => pairKey(s.from_player, s.to_player)))

      for (const fine of detectFines(match, players, alreadyFined)) {
        const { data: row, error } = await db.from('fines').insert({ ...fine, notified: false }).select('id').single()
        if (error) throw error
        finesAdded++
        if (await notify(fine)) await db.from('fines').update({ notified: true }).eq('id', row.id)
      }
    }
    return NextResponse.json({ fixturesChecked: fixtures.length, finesAdded })
  } catch (error) {
    return serverError(error)
  }
}
