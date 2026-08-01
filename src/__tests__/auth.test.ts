import { beforeEach, describe, expect, it } from 'vitest'
import { registerUser, loginUser, logoutUser, getCurrentUser } from '../data/auth'

describe('auth flow', () => {
  beforeEach(() => {
    localStorage.clear()
    logoutUser()
  })

  it('registers a new user and lets them log in', () => {
    const createdUser = registerUser({
      name: 'پارسا محمدی',
      email: 'parsa@example.com',
      password: 'StrongPass123!'
    })

    expect(createdUser).toBeTruthy()
    expect(createdUser?.email).toBe('parsa@example.com')

    const session = loginUser('parsa@example.com', 'StrongPass123!')
    expect(session?.user.email).toBe('parsa@example.com')
    expect(getCurrentUser()?.email).toBe('parsa@example.com')
  })

  it('rejects duplicate email addresses', () => {
    const first = registerUser({
      name: 'کاربر اول',
      email: 'duplicate@example.com',
      password: 'StrongPass123!'
    })

    const second = registerUser({
      name: 'کاربر دوم',
      email: 'duplicate@example.com',
      password: 'AnotherPass123!'
    })

    expect(first).toBeTruthy()
    expect(second).toBeNull()
  })

  it('registers a user with a phone number', () => {
    const createdUser = registerUser({
      name: 'سارا رضایی',
      phone: '09120000000',
      password: 'StrongPass123!'
    })

    expect(createdUser).toBeTruthy()
    expect(createdUser?.phone).toBe('09120000000')
  })
})
