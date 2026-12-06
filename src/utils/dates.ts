import type { Schedule } from '../types/birthday'

const dayMs = 86_400_000
const calendars = new Map<string, Intl.DateTimeFormat>()

// Encode local calendar labels as UTC day numbers, independent of host timezone.
export function calendarDay(ms: number, zone: string) {
  let calendar = calendars.get(zone)
  if (!calendar) {
    calendar = new Intl.DateTimeFormat('en-GB', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' })
    calendars.set(zone, calendar)
  }
  const parts = calendar.formatToParts(ms)
  const part = (key: string) => Number(parts.find(p => p.type === key)?.value)
  return Date.UTC(part('year'), part('month') - 1, part('day'))
}

function startOfDay(day: number, zone: string) {
  // Find the first instant bearing this local date, even on a clock-change day.
  let low = day - dayMs
  let high = day + dayMs
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2)
    if (calendarDay(mid, zone) < day) low = mid
    else high = mid
  }
  return high
}

function occurrence(p: Schedule, year: number) {
  const first = Date.UTC(year, p.month - 1, 1)
  const last = new Date(Date.UTC(year, p.month, 0)).getUTCDate()
  return first + (Math.min(last, p.day) - 1) * dayMs
}

export function selectBirthday<T extends Schedule>(profiles: readonly T[], now: number, zone: string) {
  const today = calendarDay(now, zone)
  const year = new Date(today).getUTCFullYear()
  const ids = new Set<string>()
  const candidates = profiles.filter(p => p.enabled).map(profile => {
    const { id, month, day, priority = 0 } = profile
    const limit = new Date(Date.UTC(2000, month, 0)).getUTCDate()
    if (!id.trim() || ids.has(id) || !Number.isFinite(priority) || !Number.isInteger(month) ||
        month < 1 || month > 12 || !Number.isInteger(day) || day < 1 || day > limit) {
      throw new Error('Invalid birthday configuration: ' + id)
    }
    ids.add(id)
    let date = occurrence(profile, year)
    if (date < today) date = occurrence(profile, year + 1)
    return { profile, date, priority }
  })
  candidates.sort((a, b) => a.date - b.date || b.priority - a.priority || (a.profile.id < b.profile.id ? -1 : 1))
  const first = candidates[0]
  if (!first) return null
  return {
    profile: first.profile,
    today: first.date === today,
    occurrence: new Date(first.date).toISOString().slice(0, 10),
    target: startOfDay(first.date, zone),
  }
}

export function countdown(target: number, now: number) {
  const seconds = Math.max(0, Math.ceil((target - now) / 1000))
  return { days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60 }
}
