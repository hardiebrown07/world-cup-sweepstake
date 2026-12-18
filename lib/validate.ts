import { TEAMS_2022, TEAMS_2026 } from './teams.ts'
import type { Mode } from './types.ts'

type Squad = { name: string; teams: string[] }

export const isMode = (value: unknown): value is Mode => value === '2022' || value === '2026'

/** Returns the squads if every name is unique and every team is real and drawn once, otherwise null. */
export function parseSquads(input: unknown, mode: Mode): Squad[] | null {
  if (!Array.isArray(input) || input.length < 2 || input.length > 16) return null
  const valid = new Set((mode === '2022' ? TEAMS_2022 : TEAMS_2026).map(t => t.n))
  const perPlayer = mode === '2022' ? 2 : 3
  const names = new Set<string>()
  const drawn = new Set<string>()
  const squads: Squad[] = []
  for (const p of input) {
    const name = typeof p?.name === 'string' ? p.name.trim() : ''
    if (!name || name.length > 20 || names.has(name)) return null
    if (!Array.isArray(p.teams) || p.teams.length !== perPlayer) return null
    for (const t of p.teams) {
      if (!valid.has(t) || drawn.has(t)) return null
      drawn.add(t)
    }
    names.add(name)
    squads.push({ name, teams: p.teams })
  }
  return squads
}
