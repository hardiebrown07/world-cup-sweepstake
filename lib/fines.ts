import type { Match, NewFine, FineType } from './types.ts'

type Squad = { name: string; teams: string[] }

const HAMMERING_MARGIN = 4

export function getOwner(team: string, players: Squad[]): string | null {
  return players.find(p => p.teams.includes(team))?.name ?? null
}

export function pairKey(a: string, b: string): string {
  return [a, b].sort().join('|')
}

/**
 * Works out who owes whom a pint for one match.
 *
 * Any two players can only exchange one pint per match. `alreadyFined` carries the
 * pairs stored by earlier polls, so running this again mid-match adds nothing twice.
 */
export function detectFines(match: Match, players: Squad[], alreadyFined: Set<string> = new Set()): NewFine[] {
  const fined = new Set(alreadyFined)
  const fines: NewFine[] = []
  const otherSide = (team: string) => (team === match.home ? match.away : match.home)

  function add(offTeam: string, type: FineType, detail: string) {
    const oppTeam = otherSide(offTeam)
    const from = getOwner(offTeam, players)
    const to = getOwner(oppTeam, players)
    if (!from || !to || from === to) return
    const key = pairKey(from, to)
    if (fined.has(key)) return
    fined.add(key)
    fines.push({
      from_player: from, to_player: to, off_team: offTeam, opp_team: oppTeam,
      fine_type: type, match_label: match.label, detail, match_id: match.id,
    })
  }

  // Chronological order, so a late red card can't displace an earlier own goal between polls.
  for (const e of [...match.events].sort((a, b) => a.minute - b.minute)) {
    if (e.type === 'red-card') add(e.team, 'red-card', `${e.player} 🟥 ${e.minute}'`)
    else add(otherSide(e.team), 'own-goal', `${e.player} ⚽ OG ${e.minute}'`)
  }

  const margin = Math.abs(match.homeScore - match.awayScore)
  if (match.finished && margin >= HAMMERING_MARGIN) {
    const loser = match.homeScore < match.awayScore ? match.home : match.away
    add(loser, 'hammered', `${loser} lost ${match.homeScore}-${match.awayScore} (by ${margin})`)
  }

  return fines
}
