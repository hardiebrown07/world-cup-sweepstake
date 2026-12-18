import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { SESSION_COOKIE, isValidSession } from './auth'

export async function isAdmin(): Promise<boolean> {
  return isValidSession((await cookies()).get(SESSION_COOKIE)?.value, process.env.ADMIN_PASSWORD)
}

export const unauthorised = () => NextResponse.json({ error: 'Unauthorised' }, { status: 401 })
export const demoOnly = () => NextResponse.json({ error: 'Not available in demo mode' }, { status: 403 })
export const serverError = (error: unknown) => {
  console.error(error)
  return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
}
