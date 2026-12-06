import { useState, type CSSProperties } from 'react'
import { Heart, Mail } from 'lucide-react'
import { birthdays, rose } from './config/birthdays'
import { site } from './config/site'
import { useBirthday } from './hooks/useBirthday'
import { BirthdayHero } from './components/BirthdayHero'
import './styles/global.css'

export default function App() {
  const { active, now } = useBirthday(birthdays)
  const [opened, setOpened] = useState('')
  const profile = active?.profile
  const key = profile ? profile.id + active?.occurrence : ''
  const theme = profile?.theme ?? rose
  const style = Object.fromEntries(Object.entries(theme).map(([k,v]) => ['--' + k,v])) as CSSProperties
  return <div className="site" style={style}>
    <header><div className="wrap mast"><a className="brand" href="#top"><Mail aria-hidden="true"/>birthday pending.</a>
    <span className="tagline">{site.tagline}</span></div></header>
    <main className="wrap" id="top">{active && profile ? <>
      <BirthdayHero profile={profile} today={active.today} now={now} target={active.target} onStart={() => setOpened(key)}/>
      {opened === key && <section><h2>{profile.quiz.title}</h2></section>}
    </> : <section className="empty"><h1>birthday pending.</h1><p>No birthdays on the calendar just yet.</p></section>}</main>
    <footer className="wrap"><Heart size={15} aria-hidden="true"/> {site.tagline}</footer>
  </div>
}
