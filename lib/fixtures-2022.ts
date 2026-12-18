import { GROUP_LETTERS, flagFor } from './teams.ts'
import { detectFines } from './fines.ts'
import type { BracketMatch, Fine, GroupEntry, Match, MatchEvent } from './types.ts'

type Fixture = {
  id: number; round: string
  home: string; away: string
  homeScore: number; awayScore: number
  pens?: [number, number]
  events?: MatchEvent[]
}

// Finished tournament, so results are bundled rather than fetched: no API key or rate limit to replay it.
const FIXTURES: Fixture[] = [
  { id: 855736, round: 'Group Stage - 1', home: 'Qatar', away: 'Ecuador', homeScore: 0, awayScore: 2 },
  { id: 855735, round: 'Group Stage - 1', home: 'England', away: 'Iran', homeScore: 6, awayScore: 2 },
  { id: 855734, round: 'Group Stage - 1', home: 'Senegal', away: 'Netherlands', homeScore: 0, awayScore: 2 },
  { id: 866681, round: 'Group Stage - 1', home: 'USA', away: 'Wales', homeScore: 1, awayScore: 1 },
  { id: 855737, round: 'Group Stage - 1', home: 'Argentina', away: 'Saudi Arabia', homeScore: 1, awayScore: 2 },
  { id: 855738, round: 'Group Stage - 1', home: 'Denmark', away: 'Tunisia', homeScore: 0, awayScore: 0 },
  { id: 855739, round: 'Group Stage - 1', home: 'Mexico', away: 'Poland', homeScore: 0, awayScore: 0 },
  { id: 871850, round: 'Group Stage - 1', home: 'France', away: 'Australia', homeScore: 4, awayScore: 1 },
  { id: 855740, round: 'Group Stage - 1', home: 'Morocco', away: 'Croatia', homeScore: 0, awayScore: 0 },
  { id: 855741, round: 'Group Stage - 1', home: 'Germany', away: 'Japan', homeScore: 1, awayScore: 2 },
  { id: 871851, round: 'Group Stage - 1', home: 'Spain', away: 'Costa Rica', homeScore: 7, awayScore: 0 },
  { id: 855742, round: 'Group Stage - 1', home: 'Belgium', away: 'Canada', homeScore: 1, awayScore: 0 },
  { id: 855743, round: 'Group Stage - 1', home: 'Switzerland', away: 'Cameroon', homeScore: 1, awayScore: 0 },
  { id: 855744, round: 'Group Stage - 1', home: 'Uruguay', away: 'South Korea', homeScore: 0, awayScore: 0 },
  { id: 855745, round: 'Group Stage - 1', home: 'Portugal', away: 'Ghana', homeScore: 3, awayScore: 2 },
  { id: 855746, round: 'Group Stage - 1', home: 'Brazil', away: 'Serbia', homeScore: 2, awayScore: 0 },
  { id: 866682, round: 'Group Stage - 2', home: 'Wales', away: 'Iran', homeScore: 0, awayScore: 2, events: [{ type: 'red-card', team: 'Wales', player: 'Wayne Hennessey', minute: 86 }] },
  { id: 855747, round: 'Group Stage - 2', home: 'Qatar', away: 'Senegal', homeScore: 1, awayScore: 3 },
  { id: 855748, round: 'Group Stage - 2', home: 'Netherlands', away: 'Ecuador', homeScore: 1, awayScore: 1 },
  { id: 855749, round: 'Group Stage - 2', home: 'England', away: 'USA', homeScore: 0, awayScore: 0 },
  { id: 871852, round: 'Group Stage - 2', home: 'Tunisia', away: 'Australia', homeScore: 0, awayScore: 1 },
  { id: 855750, round: 'Group Stage - 2', home: 'Poland', away: 'Saudi Arabia', homeScore: 2, awayScore: 0 },
  { id: 855751, round: 'Group Stage - 2', home: 'France', away: 'Denmark', homeScore: 2, awayScore: 1 },
  { id: 855752, round: 'Group Stage - 2', home: 'Argentina', away: 'Mexico', homeScore: 2, awayScore: 0 },
  { id: 871853, round: 'Group Stage - 2', home: 'Japan', away: 'Costa Rica', homeScore: 0, awayScore: 1 },
  { id: 855753, round: 'Group Stage - 2', home: 'Belgium', away: 'Morocco', homeScore: 0, awayScore: 2 },
  { id: 855754, round: 'Group Stage - 2', home: 'Croatia', away: 'Canada', homeScore: 4, awayScore: 1 },
  { id: 855755, round: 'Group Stage - 2', home: 'Spain', away: 'Germany', homeScore: 1, awayScore: 1 },
  { id: 855756, round: 'Group Stage - 2', home: 'Cameroon', away: 'Serbia', homeScore: 3, awayScore: 3 },
  { id: 855757, round: 'Group Stage - 2', home: 'South Korea', away: 'Ghana', homeScore: 2, awayScore: 3 },
  { id: 855758, round: 'Group Stage - 2', home: 'Brazil', away: 'Switzerland', homeScore: 1, awayScore: 0 },
  { id: 855759, round: 'Group Stage - 2', home: 'Portugal', away: 'Uruguay', homeScore: 2, awayScore: 0 },
  { id: 855760, round: 'Group Stage - 3', home: 'Netherlands', away: 'Qatar', homeScore: 2, awayScore: 0 },
  { id: 855761, round: 'Group Stage - 3', home: 'Ecuador', away: 'Senegal', homeScore: 1, awayScore: 2 },
  { id: 855762, round: 'Group Stage - 3', home: 'Iran', away: 'USA', homeScore: 0, awayScore: 1 },
  { id: 866683, round: 'Group Stage - 3', home: 'Wales', away: 'England', homeScore: 0, awayScore: 3 },
  { id: 871854, round: 'Group Stage - 3', home: 'Australia', away: 'Denmark', homeScore: 1, awayScore: 0 },
  { id: 855763, round: 'Group Stage - 3', home: 'Tunisia', away: 'France', homeScore: 1, awayScore: 0 },
  { id: 855765, round: 'Group Stage - 3', home: 'Saudi Arabia', away: 'Mexico', homeScore: 1, awayScore: 2 },
  { id: 855764, round: 'Group Stage - 3', home: 'Poland', away: 'Argentina', homeScore: 0, awayScore: 2 },
  { id: 855766, round: 'Group Stage - 3', home: 'Croatia', away: 'Belgium', homeScore: 0, awayScore: 0 },
  { id: 855767, round: 'Group Stage - 3', home: 'Canada', away: 'Morocco', homeScore: 1, awayScore: 2, events: [{ type: 'own-goal', team: 'Canada', player: 'Nayef Aguerd', minute: 40 }] },
  { id: 855768, round: 'Group Stage - 3', home: 'Japan', away: 'Spain', homeScore: 2, awayScore: 1 },
  { id: 871855, round: 'Group Stage - 3', home: 'Costa Rica', away: 'Germany', homeScore: 2, awayScore: 4 },
  { id: 855769, round: 'Group Stage - 3', home: 'South Korea', away: 'Portugal', homeScore: 2, awayScore: 1 },
  { id: 855770, round: 'Group Stage - 3', home: 'Ghana', away: 'Uruguay', homeScore: 0, awayScore: 2 },
  { id: 855772, round: 'Group Stage - 3', home: 'Serbia', away: 'Switzerland', homeScore: 2, awayScore: 3 },
  { id: 855771, round: 'Group Stage - 3', home: 'Cameroon', away: 'Brazil', homeScore: 1, awayScore: 0, events: [{ type: 'red-card', team: 'Cameroon', player: 'Vincent Aboubakar', minute: 90 }] },
  { id: 976533, round: 'Round of 16', home: 'Netherlands', away: 'USA', homeScore: 3, awayScore: 1 },
  { id: 976642, round: 'Round of 16', home: 'Argentina', away: 'Australia', homeScore: 2, awayScore: 1, events: [{ type: 'own-goal', team: 'Australia', player: 'Enzo Fernández', minute: 77 }] },
  { id: 976643, round: 'Round of 16', home: 'France', away: 'Poland', homeScore: 3, awayScore: 1 },
  { id: 976534, round: 'Round of 16', home: 'England', away: 'Senegal', homeScore: 3, awayScore: 0 },
  { id: 977344, round: 'Round of 16', home: 'Japan', away: 'Croatia', homeScore: 1, awayScore: 1, pens: [1, 3] },
  { id: 977705, round: 'Round of 16', home: 'Brazil', away: 'South Korea', homeScore: 4, awayScore: 1 },
  { id: 977345, round: 'Round of 16', home: 'Morocco', away: 'Spain', homeScore: 0, awayScore: 0, pens: [3, 0] },
  { id: 977706, round: 'Round of 16', home: 'Portugal', away: 'Switzerland', homeScore: 6, awayScore: 1 },
  { id: 978072, round: 'Quarter-finals', home: 'Croatia', away: 'Brazil', homeScore: 1, awayScore: 1, pens: [4, 2] },
  { id: 977794, round: 'Quarter-finals', home: 'Netherlands', away: 'Argentina', homeScore: 2, awayScore: 2, pens: [3, 4], events: [{ type: 'red-card', team: 'Netherlands', player: 'Denzel Dumfries', minute: 120 }] },
  { id: 978088, round: 'Quarter-finals', home: 'Morocco', away: 'Portugal', homeScore: 1, awayScore: 0, events: [{ type: 'red-card', team: 'Morocco', player: 'Walid Cheddira', minute: 90 }] },
  { id: 978036, round: 'Quarter-finals', home: 'England', away: 'France', homeScore: 1, awayScore: 2 },
  { id: 978279, round: 'Semi-finals', home: 'Argentina', away: 'Croatia', homeScore: 3, awayScore: 0 },
  { id: 978488, round: 'Semi-finals', home: 'France', away: 'Morocco', homeScore: 2, awayScore: 0 },
  { id: 979138, round: '3rd Place Final', home: 'Croatia', away: 'Morocco', homeScore: 2, awayScore: 1 },
  { id: 979139, round: 'Final', home: 'Argentina', away: 'France', homeScore: 3, awayScore: 3, pens: [4, 2] },
]

const isGroupGame = (f: Fixture) => f.round.startsWith('Group Stage')

export const MATCHES_2022: Match[] = FIXTURES.map(f => ({
  id: `2022-${f.id}`,
  label: `${f.home} vs ${f.away} (${f.round})`,
  home: f.home, away: f.away, homeScore: f.homeScore, awayScore: f.awayScore,
  finished: true,
  events: f.events ?? [],
}))

export function replayFines(players: { name: string; teams: string[] }[]): Fine[] {
  return MATCHES_2022
    .flatMap(m => detectFines(m, players))
    .map(f => ({ ...f, id: `${f.match_id}-${f.fine_type}-${f.off_team}` }))
}

export function groups2022(): GroupEntry[][] {
  const table = new Map<string, GroupEntry>()
  for (const name of Object.keys(GROUP_LETTERS)) {
    table.set(name, { name, flag: flagFor(name), p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0, rank: 0 })
  }
  const record = (team: string, scored: number, conceded: number) => {
    const t = table.get(team)!
    t.p++; t.gf += scored; t.ga += conceded; t.gd = t.gf - t.ga
    if (scored > conceded) { t.w++; t.pts += 3 }
    else if (scored === conceded) { t.d++; t.pts++ }
    else t.l++
  }
  for (const f of FIXTURES.filter(isGroupGame)) {
    record(f.home, f.homeScore, f.awayScore)
    record(f.away, f.awayScore, f.homeScore)
  }
  return [...new Set(Object.values(GROUP_LETTERS))].sort().map(letter =>
    [...table.values()]
      .filter(t => GROUP_LETTERS[t.name] === letter)
      .sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf)
      .map((t, i) => ({ ...t, rank: i + 1 })))
}

export function bracket2022(): BracketMatch[] {
  return FIXTURES.filter(f => !isGroupGame(f)).map(f => {
    const [h, a] = f.pens ?? [f.homeScore, f.awayScore]
    return {
      id: f.id, round: f.round,
      home: f.home, homeFlag: flagFor(f.home), homeScore: f.homeScore,
      away: f.away, awayFlag: flagFor(f.away), awayScore: f.awayScore,
      winner: h > a ? f.home : f.away,
      status: f.pens ? 'PEN' : 'FT',
      penHome: f.pens?.[0] ?? null, penAway: f.pens?.[1] ?? null,
    }
  })
}
