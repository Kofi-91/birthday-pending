import { useState, type CSSProperties } from 'react'
import { Heart, Mail, Music } from 'lucide-react'
import { birthdays, rose } from './config/birthdays'
import { site } from './config/site'
import { useBirthday } from './hooks/useBirthday'
import { BirthdayHero } from './components/BirthdayHero'
import { Celebration } from './components/Celebration'
import { BirthdayQuiz } from './components/BirthdayQuiz'
import { sendAnswers, mockMode } from './services/submissions'
import './styles/global.css'
import './styles/theatre.css'

export default function App() {
  const { active, now } = useBirthday(birthdays)
  const [opened, setOpened] = useState('')
  const profile = active?.profile
  const key = profile ? profile.id + active?.occurrence : ''
  const theme = profile?.theme ?? rose
  const FooterIcon = theme.decoration === 'theatre' ? Music : Heart
  const style = Object.fromEntries(Object.entries(theme).map(([k,v]) => ['--' + k,v])) as CSSProperties
  return <div className="site" data-decoration={theme.decoration} style={style}>
    <header><div className="wrap mast"><a className="brand" href="#top"><Mail aria-hidden="true"/>birthday pending.</a>
    <span className="tagline">{site.tagline}</span></div></header>
    <main className="wrap" id="top">{active && profile ? <>
      <BirthdayHero profile={profile} today={active.today} now={now} target={active.target}
        celebration={<Celebration key={key} theme={theme}/>} onStart={() => {
          setOpened(key)
          document.getElementById('investigation')?.scrollIntoView()
        }}/>
      {mockMode && <p role="status">Development preview · Email delivery is simulated.</p>}
      {profile.quiz.enabled && <BirthdayQuiz key={key} profile={profile} open={opened === key} onStart={() => setOpened(key)}
        send={(answers, trap) => sendAnswers(profile, active.occurrence, answers, trap)}/>}
    </> : <section className="empty"><h1>birthday pending.</h1><p>No birthdays on the calendar just yet.</p></section>}</main>
    <footer className="wrap"><FooterIcon size={15} aria-hidden="true"/> {site.tagline}</footer>
  </div>
}
