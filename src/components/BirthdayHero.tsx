import { CalendarDays, Feather, Heart, Mail, Sparkles, Star } from 'lucide-react'
import type { BirthdayProfile } from '../types/birthday'
import { countdown } from '../utils/dates'
import { site } from '../config/site'

function Letter({ profile, date }: { profile: BirthdayProfile; date: string }) {
  const Mark = { hearts: Heart, stars: Star, theatre: Feather, confetti: Sparkles }[profile.theme.decoration]
  return <div className="letter-scene" aria-hidden="true">
    <span className="twinkle t1">✦</span><span className="twinkle t2">✧</span><span className="twinkle t3">✧</span>
    <div className="envelope"><div className="fold" /></div>
    <div className="letter"><div className="letter-border">
      <div className="postal"><div className="postmark">BIRTHDAY POST<small>{date}</small></div><span className="waves">∿∿∿</span>
      <span className="stamp"><Mark size={25}/></span></div>
      <i style={profile.theme.decoration === 'theatre' ? { fontSize: Math.min(11, 110 / (profile.name.length + 4)) + 'cqw' } : undefined}>For {profile.name}</i><span className="written-date">{date}</span>
      <span className="letter-rule">✧</span>
    </div></div>
    <div className="seal"><Mark size={28}/></div>
  </div>
}

export function BirthdayHero({ profile, target, now, today, onStart, celebration }: {
  profile: BirthdayProfile; target: number; now: number; today: boolean; onStart: () => void; celebration?: React.ReactNode
}) {
  const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', timeZone: site.timezone }).format(target)
  return <section className="hero"><div className="hero-copy">
    <p className="eyebrow"><CalendarDays size={15}/> {date} <span>·</span> {profile.name}'s edition</p>
    {today && profile.labels?.celebration && <p className="act">{profile.labels.celebration}</p>}
    <h1>{today ? 'Happy birthday, ' + profile.name + '!' : profile.heading}</h1>
    <p className="subtitle">{today ? profile.birthdayMessage : profile.subtitle}</p>
    {today ? celebration : <>
      <p className="timer-label">{profile.countdownLabel}</p>
      <div className="countdown" role="timer" aria-label={profile.countdownLabel}>{Object.entries(countdown(target, now)).map(([unit, n]) =>
      <div key={unit}><strong>{String(n).padStart(2, '0')}</strong><small>{unit}</small></div>)}</div></>}
    {profile.quiz.enabled && <button className="primary" onClick={onStart}><Mail size={17}/> {profile.labels?.start ?? 'Open the investigation'}</button>}
  </div><Letter profile={profile} date={date}/></section>
}
