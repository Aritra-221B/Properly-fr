import jwt from 'jsonwebtoken'
import { AUTH_TOKEN_TTL_HOURS } from './constants'

const DEFAULT_SECRET = 'change-me-for-production'

export interface SessionUser {
  id: string
  name: string
  email: string
  loginMode: 'demo' | 'local'
  loginTime: string
}

interface TokenPayload {
  id: string
  name: string
  email: string
  loginMode: 'demo' | 'local'
}

export function getAuthSecret() {
  return process.env.AUTH_SECRET || DEFAULT_SECRET
}

export function createSessionToken(payload: TokenPayload) {
  const secret = getAuthSecret()
  return jwt.sign(payload, secret, { expiresIn: `${AUTH_TOKEN_TTL_HOURS}h` })
}

export function decodeSessionToken(token: string): SessionUser | null {
  try {
    const secret = getAuthSecret()
    const decoded = jwt.verify(token, secret) as TokenPayload
    return {
      id: decoded.id,
      name: decoded.name,
      email: decoded.email,
      loginMode: decoded.loginMode,
      loginTime: new Date().toISOString(),
    }
  } catch (error) {
    console.error('[auth] Failed to verify token', error)
    return null
  }
}
