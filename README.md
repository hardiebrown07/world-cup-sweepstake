# World Cup Sweepstake

A web app for running a World Cup sweepstake between friends or colleagues, where red cards, own goals and heavy defeats cost you a pint.

![World Cup Sweepstake](docs/screenshot.png)

## What it does

An organiser enters up to 16 players and shares out the teams, by dragging them onto players or letting the app deal them. Everyone else gets a page with the squads, the group tables, the knockout bracket and a league table of players.

The fines are the main event. If your team gets a red card, scores an own goal or loses by four or more, you owe the owner of the other team a pint. The app works these out from match data, keeps a running ledger of who owes whom, and can post each fine to a Google Chat space.

The demo replays the 2022 World Cup with fictional players. You can run your own draw and see what it would have cost you. Nothing you enter is saved.

## How it works

**One function decides every fine.** `detectFines` in `lib/fines.ts` takes a match, its events and the squads, and returns who owes whom. It has no database or network access, so the live poller, the 2022 replay and the tests all share it.

**Polling repeatedly without fining twice.** Two players can only exchange one pint per match, but an in-progress match is checked again and again. Events are processed in the order they happened, so a late red card cannot displace an earlier own goal, and pairs already fined in that match are passed back in. A unique index in the database covers the case where two polls overlap.

**Own goals run backwards.** The match API reports an own goal against the team it counts for, not the team that scored it. The fine has to go to the other side, which is easy to get wrong, so there is a test for it.

**The browser never talks to the database.** All reads and writes go through API routes. The admin password is checked on the server, which sets a signed, HttpOnly session cookie. Every route that writes checks that cookie (or, for the poller, its own secret), and row level security blocks everything except the server.

**Demo mode needs no services.** With no database configured, the app uses bundled 2022 results. Group tables and the bracket are calculated from the 64 scores, and a test checks them against the teams that really qualified.

## Stack

- Next.js (App Router), React and TypeScript
- Supabase (Postgres)
- API-Football for live match data
- Node's built-in test runner
- Vercel

## Running it locally

Requires Node 22.18 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000. It starts in demo mode.

```bash
npm test
```

To run it for real, create a Supabase project, run `supabase/schema.sql`, and copy `.env.example` to `.env.local` with your values. For live fines, call `/api/poll-matches` every few minutes with the header `Authorization: Bearer <CRON_SECRET>`.

## Status

Demo build: https://world-cup-sweepstake-pi.vercel.app

This is a cleaned-up copy of an early version, written before the 2026 tournament. It is not being developed further. Known gaps:

- The 2026 team list is a prediction made before qualifying finished, so some teams are wrong.
- The live mode has not been run against a real tournament in this form, and the database schema was written for this copy.
- Most of the interface is still in one large component, `app/page.tsx`.
- The admin login has no rate limiting.
