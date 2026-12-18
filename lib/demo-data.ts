import type { Player } from './types.ts'

// Fictional players. Two 2022 teams each.
const SQUADS: [string, string, string][] = [
  ['Ada', 'Argentina', 'Wales'], ['Bruno', 'France', 'Cameroon'], ['Cleo', 'England', 'Qatar'],
  ['Dev', 'Brazil', 'Iran'], ['Elsa', 'Spain', 'Ghana'], ['Felix', 'Germany', 'Tunisia'],
  ['Greta', 'Portugal', 'Costa Rica'], ['Hugo', 'Netherlands', 'Serbia'], ['Ines', 'Belgium', 'Australia'],
  ['Jonah', 'Croatia', 'Saudi Arabia'], ['Kira', 'Morocco', 'Ecuador'], ['Luca', 'Uruguay', 'Canada'],
  ['Mabel', 'USA', 'Switzerland'], ['Nico', 'Mexico', 'Senegal'], ['Orla', 'Denmark', 'South Korea'],
  ['Pablo', 'Japan', 'Poland'],
]

export const SAMPLE_NAMES = SQUADS.map(([name]) => name)

export const DEMO_PLAYERS: Player[] = SQUADS.map(([name, ...teams]) => ({ id: name, name, teams }))
