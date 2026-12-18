import { NextResponse } from 'next/server'
import { bracket2022, groups2022 } from '@/lib/fixtures-2022'
import { fetchFootball } from '@/lib/football-api'
import { serverError } from '@/lib/session'
import { flagFor, mapTeamName } from '@/lib/teams'
import type { BracketMatch, GroupEntry } from '@/lib/types'

const KNOCKOUT_ROUNDS = ['Round of 32', 'Round of 16', 'Quarter-finals', 'Semi-finals', '3rd Place Final', 'Final']

type ApiStanding = {
  team: { name: string }; rank: number; points: number; goalsDiff: number
  all: { played: number; win: number; draw: number; lose: number; goals: { for: number; against: number } }
}
type ApiSide = { name: string; winner: boolean | null }
type ApiFixture = {
  fixture: { id: number; status: { short: string } }; league: { round: string }
  teams: { home: ApiSide; away: ApiSide }
  goals: { home: number | null; away: number | null }
  score: { penalty: { home: number | null; away: number | null } }
}

function toGroupEntry(s: ApiStanding): GroupEntry {
  const name = mapTeamName(s.team.name)
  return {
    name, flag: flagFor(name), rank: s.rank, pts: s.points, gd: s.goalsDiff,
    p: s.all.played, w: s.all.win, d: s.all.draw, l: s.all.lose, gf: s.all.goals.for, ga: s.all.goals.against,
  }
}

function toBracketMatch(f: ApiFixture): BracketMatch {
  const home = mapTeamName(f.teams.home.name)
  const away = mapTeamName(f.teams.away.name)
  return {
    id: f.fixture.id, round: f.league.round, status: f.fixture.status.short,
    home, homeFlag: flagFor(home), homeScore: f.goals.home,
    away, awayFlag: flagFor(away), awayScore: f.goals.away,
    winner: f.teams.home.winner ? home : f.teams.away.winner ? away : null,
    penHome: f.score.penalty.home, penAway: f.score.penalty.away,
  }
}

export async function GET(request: Request) {
  const season = new URL(request.url).searchParams.get('season')
  if (season !== '2026') return NextResponse.json({ groups: groups2022(), bracket: bracket2022() })
  if (!process.env.API_FOOTBALL_KEY) return NextResponse.json({ groups: [], bracket: [] })

  try {
    const [standings, ...rounds] = await Promise.all([
      fetchFootball('standings?league=1&season=2026'),
      ...KNOCKOUT_ROUNDS.map(r => fetchFootball(`fixtures?league=1&season=2026&round=${encodeURIComponent(r)}`)),
    ])
    const groups: ApiStanding[][] = standings.response?.[0]?.league?.standings ?? []
    return NextResponse.json({
      groups: groups.map(g => g.map(toGroupEntry)),
      bracket: rounds.flatMap(r => (r.response ?? []).map(toBracketMatch)),
    })
  } catch (error) {
    return serverError(error)
  }
}
