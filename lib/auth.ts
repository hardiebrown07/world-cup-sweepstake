import { createHmac, createHash, timingSafeEqual } from 'node:crypto'

export const SESSION_COOKIE = 'sweepstake_admin'
export const SESSION_SECONDS = 60 * 60 * 8

// Hashing first gives timingSafeEqual the equal lengths it needs.
export function safeEqual(a: string, b: string): boolean {
  const digest = (s: string) => createHash('sha256').update(s).digest()
  return timingSafeEqual(digest(a), digest(b))
}

const sign = (expires: string, secret: string) => createHmac('sha256', secret).update(expires).digest('hex')

export function createSession(secret: string, now = Date.now()): string {
  const expires = String(now + SESSION_SECONDS * 1000)
  return `${expires}.${sign(expires, secret)}`
}

export function isValidSession(token: string | undefined, secret: string | undefined, now = Date.now()): boolean {
  if (!token || !secret) return false
  const [expires, signature] = token.split('.')
  if (!expires || !signature || !safeEqual(signature, sign(expires, secret))) return false
  return Number(expires) > now
}
