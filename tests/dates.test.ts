import { expect, it } from 'vitest'
import { countdown, selectBirthday } from '../src/utils/dates'
import type { Schedule } from '../src/types/birthday'

const p = (id: string, month: number, day: number, priority = 0): Schedule => ({ id, month, day, priority, enabled: true })
const choose = (profiles: Schedule[], iso: string) => selectBirthday(profiles, Date.parse(iso), 'Europe/London')
const ella = p('ella', 12, 15)
const jan = p('jan', 1, 4)
it('rotates from upcoming through the entire birthday into January', () => {
  const profiles = [jan, ella]
  expect(choose(profiles, '2026-12-06T10:00Z')).toMatchObject({ profile: ella, today: false })
  for (const time of ['00:00', '23:59']) expect(choose(profiles, '2026-12-15T' + time + 'Z')).toMatchObject({ profile: ella, today: true })
  expect(choose(profiles, '2026-12-16T00:00Z')).toMatchObject({ profile: jan, occurrence: '2027-01-04' })
})
it('ignores disabled entries and returns null for an empty calendar', () => {
  for (const profiles of [[], [{ ...ella, enabled: false }]]) expect(choose(profiles, '2026-12-15T00:00Z')).toBeNull()
})
it('uses descending priority and stable ID ordering for ties', () => {
  const profiles = [ella, { ...ella, id: 'z', priority: 3 }, { ...ella, id: 'a', priority: 3 }]
  for (const order of [profiles, [...profiles].reverse()]) expect(choose(order, '2026-12-15T00:00Z')?.profile.id).toBe('a')
})
it('observes leap day on 28 February in common years', () => {
  const profiles = [p('leap', 2, 29)]
  expect(choose(profiles, '2027-02-28T10:00Z')?.today).toBe(true)
  expect(choose(profiles, '2028-02-28T10:00Z')?.occurrence).toBe('2028-02-29')
})
it.each([[p('bad', 4, 31)], [p('bad', 0, 2)], [p('bad', 3, 0)], [p('bad', 1.5, 1)], [ella, ella]])('rejects invalid schedules', (...profiles) => {
  expect(() => choose(profiles, '2026-01-01T00:00Z')).toThrow(/configuration/)
})
it.each([
  [3, 29, '2026-03-29T00:00:00.000Z'], [3, 30, '2026-03-29T23:00:00.000Z'],
  [10, 25, '2026-10-24T23:00:00.000Z'], [10, 26, '2026-10-26T00:00:00.000Z'],
] as const)('targets London midnight for %i/%i', (month, day, iso) => {
  const profiles = [p('x', month, day)]
  const before = new Date(Date.parse(iso) - 1).toISOString()
  expect(choose(profiles, before)).toMatchObject({ today: false, target: Date.parse(iso) })
  expect(choose(profiles, iso)?.today).toBe(true)
})
it('clamps expired countdowns and separates units', () => {
  expect(countdown(0, 1000)).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  expect(countdown(90061000, 0)).toEqual({ days: 1, hours: 1, minutes: 1, seconds: 1 })
})
