import { useEffect, useMemo, useState } from 'react'
import { calendarDay, selectBirthday } from '../utils/dates'
import type { BirthdayProfile } from '../types/birthday'
import { site } from '../config/site'

function simulationOffset() {
  if (import.meta.env.DEV) {
    const value = new URLSearchParams(location.search).get('now') ?? ''
    if (/^\d{4}-\d\d-\d\dT\d\d:\d\d(:\d\d)?Z$/.test(value)) {
      const instant = Date.parse(value)
      if (Number.isFinite(instant)) return instant - Date.now()
    }
  }
  return 0
}

export function useBirthday(profiles: BirthdayProfile[]) {
  const [offset] = useState(simulationOffset)
  const [now, setNow] = useState(() => Date.now() + offset)
  useEffect(() => {
    const refresh = () => setNow(Date.now() + offset)
    const timer = window.setInterval(refresh, 1000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [offset])
  const day = calendarDay(now, site.timezone)
  const active = useMemo(() => selectBirthday(profiles, Date.now() + offset, site.timezone), [profiles, day, offset])
  return { now, active }
}
