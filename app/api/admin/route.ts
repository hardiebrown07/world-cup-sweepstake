import { NextResponse } from 'next/server'
import { SESSION_COOKIE, SESSION_SECONDS, createSession, safeEqual } from '@/lib/auth'
import { demoOnly, unauthorised } from '@/lib/session'
import { isDemo } from '@/lib/supabase'

const cookie = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/' } as const

export async function POST(request: Request) {
  if (isDemo) return demoOnly()
  const expected = process.env.ADMIN_PASSWORD
  const body = await request.json().catch(() => null)
  if (!expected || typeof body?.password !== 'string' || !safeEqual(body.password, expected)) return unauthorised()
  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, createSession(expected), { ...cookie, maxAge: SESSION_SECONDS })
  return res
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true })
  res.cookies.set(SESSION_COOKIE, '', { ...cookie, maxAge: 0 })
  return res
}
