export type User = {
  id: string
  name: string
  email?: string
  phone?: string
  password: string
  createdAt: string
}

export type AuthSession = {
  user: User
  token: string
}

const USERS_STORAGE_KEY = 'socialiran-users'
const SESSION_STORAGE_KEY = 'socialiran-session'

function readUsers(): User[] {
  if (typeof window === 'undefined') {
    return []
  }

  const raw = window.localStorage.getItem(USERS_STORAGE_KEY)
  if (!raw) {
    return []
  }

  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeUsers(users: User[]) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users))
  }
}

function readSession(): AuthSession | null {
  if (typeof window === 'undefined') {
    return null
  }

  const raw = window.localStorage.getItem(SESSION_STORAGE_KEY)
  if (!raw) {
    return null
  }

  try {
    return JSON.parse(raw) as AuthSession
  } catch {
    return null
  }
}

function validateEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function validatePhone(value: string) {
  return /^(?:\+98|0)?9\d{9}$/.test(value)
}

function writeSession(session: AuthSession | null) {
  if (typeof window !== 'undefined') {
    if (session) {
      window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session))
    } else {
      window.localStorage.removeItem(SESSION_STORAGE_KEY)
    }
  }
}

function createToken(email: string) {
  return `socialiran-${btoa(`${email}:${Date.now()}`)}`
}

export function registerUser(input: { name: string; email?: string; phone?: string; password: string }) {
  const normalizedEmail = input.email?.trim().toLowerCase()
  const normalizedPhone = input.phone?.trim()

  if (!input.name.trim() || !input.password.trim() || (!normalizedEmail && !normalizedPhone)) {
    return null
  }

  if (input.password.trim().length < 8) {
    return null
  }

  if (normalizedEmail && !validateEmail(normalizedEmail)) {
    return null
  }

  if (normalizedPhone && !validatePhone(normalizedPhone)) {
    return null
  }

  const users = readUsers()
  const existing = users.some((user) => {
    if (normalizedEmail && user.email?.toLowerCase() === normalizedEmail) {
      return true
    }

    return Boolean(normalizedPhone && user.phone === normalizedPhone)
  })

  if (existing) {
    return null
  }

  const user: User = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    email: normalizedEmail,
    phone: normalizedPhone,
    password: input.password,
    createdAt: new Date().toISOString()
  }

  users.push(user)
  writeUsers(users)
  return user
}

export function loginUser(identifier: string, password: string) {
  const normalizedIdentifier = identifier.trim().toLowerCase()
  const users = readUsers()
  const user = users.find((item) => {
    const matchesEmail = Boolean(item.email && item.email.toLowerCase() === normalizedIdentifier)
    const matchesPhone = Boolean(item.phone && item.phone === normalizedIdentifier)
    return matchesEmail || matchesPhone
  })

  if (!user || user.password !== password) {
    return null
  }

  const session: AuthSession = {
    user,
    token: createToken(user.email ?? user.phone ?? user.id)
  }

  writeSession(session)
  return session
}

export function logoutUser() {
  writeSession(null)
}

export function getCurrentUser() {
  return readSession()?.user ?? null
}

export function isAuthenticated() {
  return Boolean(readSession())
}
