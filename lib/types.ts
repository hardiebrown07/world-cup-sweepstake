export type Mode = '2022' | '2026'

export type FineType = 'red-card' | 'own-goal' | 'hammered'

export type Player = {
  id: string
  name: string
  teams: string[]
}

export type NewFine = {
  from_player: string
  to_player: string
  off_team: string
  opp_team: string
  fine_type: FineType
  match_label: string
  detail: string
  match_id: string
}

export type Fine = NewFine & { id: string }

export type MatchEvent = {
  type: 'red-card' | 'own-goal'
  // For an own goal this is the side credited with it, as the match API reports it.
  team: string
  player: string
  minute: number
}

export type Match = {
  id: string
  label: string
  home: string
  away: string
  homeScore: number
  awayScore: number
  finished: boolean
  events: MatchEvent[]
}

export type GroupEntry = {
  name: string; flag: string; p: number; w: number; d: number; l: number
  gf: number; ga: number; gd: number; pts: number; rank: number
}

export type BracketMatch = {
  id: number; round: string
  home: string; homeFlag: string; homeScore: number | null
  away: string; awayFlag: string; awayScore: number | null
  winner: string | null; status: string
  penHome: number | null; penAway: number | null
}

export type AppState = {
  demo: boolean
  isAdmin: boolean
  mode: Mode
  players: Player[]
  fines: Fine[]
}
