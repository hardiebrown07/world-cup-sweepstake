import { test } from 'node:test'
import assert from 'node:assert/strict'
import { detectFines, pairKey } from '../lib/fines.ts'
import { MATCHES_2022, bracket2022, groups2022, replayFines } from '../lib/fixtures-2022.ts'
import { DEMO_PLAYERS } from '../lib/demo-data.ts'
import { createSession, isValidSession, safeEqual } from '../lib/auth.ts'
import { parseSquads } from '../lib/validate.ts'
import type { Match } from '../lib/types.ts'

const players = [{ name: 'Ada', teams: ['Spain'] }, { name: 'Bo', teams: ['Italy', 'Malta'] }]
const match = (over: Partial<Match> = {}): Match => ({
  id: '1', label: 'Spain vs Italy', home: 'Spain', away: 'Italy',
  homeScore: 0, awayScore: 0, finished: true, events: [], ...over,
})

test('a red card fines the owner of the offending team', () => {
  const [f] = detectFines(match({ events: [{ type: 'red-card', team: 'Spain', player: 'X', minute: 10 }] }), players)
  assert.equal(f.from_player, 'Ada')
  assert.equal(f.to_player, 'Bo')
})

test('an own goal fines the side that conceded it, not the side credited', () => {
  const [f] = detectFines(match({ events: [{ type: 'own-goal', team: 'Spain', player: 'X', minute: 10 }] }), players)
  assert.equal(f.from_player, 'Bo')
})

test('a hammering needs a four goal margin and a finished match', () => {
  assert.equal(detectFines(match({ homeScore: 3 }), players).length, 0)
  assert.equal(detectFines(match({ homeScore: 4, finished: false }), players).length, 0)
  assert.equal(detectFines(match({ homeScore: 4 }), players)[0].from_player, 'Bo')
})

test('a pair exchanges one pint per match, across repeated polls too', () => {
  const m = match({ homeScore: 5, events: [{ type: 'red-card', team: 'Spain', player: 'X', minute: 80 }, { type: 'own-goal', team: 'Spain', player: 'Y', minute: 20 }] })
  const first = detectFines(m, players)
  assert.equal(first.length, 1)
  assert.equal(first[0].fine_type, 'own-goal')
  assert.equal(detectFines(m, players, new Set([pairKey('Bo', 'Ada')])).length, 0)
})

test('nobody is fined for a match between their own teams', () => {
  const m = match({ home: 'Malta', homeScore: 9 })
  assert.equal(detectFines(m, players).length, 0)
})

test('the 2022 replay matches the real tournament', () => {
  assert.equal(MATCHES_2022.length, 64)
  assert.deepEqual(groups2022().map(g => g.slice(0, 2).map(t => t.name)), [
    ['Netherlands', 'Senegal'], ['England', 'USA'], ['Argentina', 'Poland'], ['France', 'Australia'],
    ['Japan', 'Spain'], ['Morocco', 'Croatia'], ['Brazil', 'Switzerland'], ['Portugal', 'South Korea'],
  ])
  assert.ok(groups2022().every(g => g.length === 4 && g.every(t => t.p === 3)))
  const bracket = bracket2022()
  assert.equal(bracket.length, 16)
  assert.equal(bracket.find(m => m.round === 'Final')?.winner, 'Argentina')
  // Every knockout winner up to the semi-finals must appear in a later round.
  for (const [from, to] of [['Round of 16', 'Quarter-finals'], ['Quarter-finals', 'Semi-finals'], ['Semi-finals', 'Final']]) {
    const next = bracket.filter(m => m.round === to).flatMap(m => [m.home, m.away])
    assert.deepEqual(bracket.filter(m => m.round === from).map(m => m.winner).sort(), next.sort())
  }
})

test('the demo draw is valid and produces nine fines', () => {
  assert.ok(parseSquads(DEMO_PLAYERS, '2022'))
  assert.equal(new Set(DEMO_PLAYERS.flatMap(p => p.teams)).size, 32)
  assert.equal(replayFines(DEMO_PLAYERS).length, 9)
})

test('invalid draws are rejected', () => {
  const a = { name: 'A', teams: ['France', 'Spain'] }
  assert.equal(parseSquads([a, { name: 'B', teams: ['France', 'Qatar'] }], '2022'), null)
  assert.equal(parseSquads([a, { name: 'A', teams: ['Ghana', 'Qatar'] }], '2022'), null)
  assert.equal(parseSquads([a, { name: 'B', teams: ['Narnia', 'Qatar'] }], '2022'), null)
  assert.equal(parseSquads([a, null], '2022'), null)
  assert.equal(parseSquads('nope', '2022'), null)
})

test('admin sessions expire and cannot be forged', () => {
  const token = createSession('secret', 1000)
  assert.ok(isValidSession(token, 'secret', 2000))
  assert.ok(!isValidSession(token, 'other', 2000))
  assert.ok(!isValidSession(token, 'secret', Number.MAX_SAFE_INTEGER))
  assert.ok(!isValidSession(`9${token}`, 'secret', 2000))
  assert.ok(!isValidSession(undefined, 'secret'))
  assert.ok(!isValidSession(token, undefined))
  assert.ok(safeEqual('a', 'a') && !safeEqual('a', 'ab'))
})
