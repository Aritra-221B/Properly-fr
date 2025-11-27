export const DEMO_USER = {
  id: 'demo-user-123',
  name: 'Demo User',
  email: 'demo@properly.com',
  password: 'properly@123',
} as const

export const SESSION_STORAGE_KEY = 'properly.session'
export const SESSION_COOKIE_NAME = 'session_token'
export const AUTH_TOKEN_TTL_HOURS = 24 * 7 // 7 days
