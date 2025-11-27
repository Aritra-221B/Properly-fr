import { promises as fs } from 'fs'
import path from 'path'
import crypto from 'crypto'

const DATA_DIR = path.join(process.cwd(), 'data')
const USERS_FILE = path.join(DATA_DIR, 'users.json')

export interface StoredUser {
  id: string
  name: string
  email: string
  passwordHash: string
  createdAt: string
}

async function ensureStore() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
    await fs.access(USERS_FILE)
  } catch {
    await fs.writeFile(USERS_FILE, '[]', 'utf-8')
  }
}

async function readUsers(): Promise<StoredUser[]> {
  await ensureStore()
  const raw = await fs.readFile(USERS_FILE, 'utf-8')
  try {
    return JSON.parse(raw) as StoredUser[]
  } catch {
    return []
  }
}

async function writeUsers(users: StoredUser[]) {
  await ensureStore()
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8')
}

export async function findUserByEmail(email: string) {
  const users = await readUsers()
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase()) || null
}

export async function createUser(name: string, email: string, passwordHash: string) {
  const users = await readUsers()
  if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email already exists')
  }

  const newUser: StoredUser = {
    id: crypto.randomUUID(),
    name,
    email,
    passwordHash,
    createdAt: new Date().toISOString(),
  }

  users.push(newUser)
  await writeUsers(users)

  return newUser
}
