import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { recordActivity, getStreak } from './streak'

// streak.js talks to the real localStorage global — provide a minimal in-memory stand-in for Node.
function installLocalStorageStub() {
  let store = {}
  globalThis.localStorage = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v) },
    removeItem: (k) => { delete store[k] },
    clear: () => { store = {} },
  }
}

describe('Rewrite OS streak utility', () => {
  beforeEach(() => {
    installLocalStorageStub()
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-08-19T12:00:00Z'))
  })
  afterEach(() => vi.useRealTimers())

  it('starts a fresh streak at 1 on first activity', () => {
    const result = recordActivity('user1')
    expect(result.count).toBe(1)
    expect(result.bestStreak).toBe(1)
  })

  it('does not double-count activity recorded twice in the same day', () => {
    recordActivity('user1')
    const second = recordActivity('user1')
    expect(second.count).toBe(1)
  })

  it('increments the streak on consecutive-day activity', () => {
    recordActivity('user1') // day 1 (Aug 19)
    vi.setSystemTime(new Date('2026-08-20T12:00:00Z'))
    const day2 = recordActivity('user1')
    expect(day2.count).toBe(2)
  })

  it('resets the streak after a missed day', () => {
    recordActivity('user1') // Aug 19
    vi.setSystemTime(new Date('2026-08-22T12:00:00Z')) // 3 days later — gap
    const result = recordActivity('user1')
    expect(result.count).toBe(1)
  })

  it('remembers the best streak even after it resets', () => {
    recordActivity('user1') // Aug 19, count 1
    vi.setSystemTime(new Date('2026-08-20T12:00:00Z'))
    recordActivity('user1') // Aug 20, count 2, best 2
    vi.setSystemTime(new Date('2026-08-23T12:00:00Z')) // gap, resets to 1
    const result = recordActivity('user1')
    expect(result.count).toBe(1)
    expect(result.bestStreak).toBe(2)
  })

  it('keeps streaks separate per user', () => {
    recordActivity('alice')
    recordActivity('alice')
    const bob = recordActivity('bob')
    expect(bob.count).toBe(1)
  })

  it('getStreak reports 0 for a user with no activity', () => {
    expect(getStreak('newuser')).toEqual({ count: 0, bestStreak: 0, earnedToday: false })
  })

  it('getStreak stays active the day after activity (grace period)', () => {
    recordActivity('user1') // Aug 19
    vi.setSystemTime(new Date('2026-08-20T09:00:00Z')) // next day, not yet re-recorded
    const result = getStreak('user1')
    expect(result.count).toBe(1)
    expect(result.earnedToday).toBe(false)
  })

  it('getStreak drops to 0 once more than a day has passed', () => {
    recordActivity('user1') // Aug 19
    vi.setSystemTime(new Date('2026-08-22T09:00:00Z')) // 3 days later
    const result = getStreak('user1')
    expect(result.count).toBe(0)
  })
})
