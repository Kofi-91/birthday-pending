import { useEffect, useRef, useState } from 'react'
import { BookOpen, FolderHeart, LockKeyhole } from 'lucide-react'
import type { BirthdayProfile } from '../types/birthday'
import { readable, validate, type Answers } from '../utils/answers'
import './quiz.css'

interface Props {
  profile: BirthdayProfile
  open: boolean
  onStart: () => void
  send: (answers: Answers, trap: string) => Promise<'accepted' | 'mock'>
}

export function BirthdayQuiz(props: Props) {
  return <Wizard key={props.profile.id} {...props}/>
}

function Wizard({ profile, open, onStart, send }: Props) {
  const { quiz, labels } = profile
  const TabIcon = profile.theme.decoration === 'theatre' ? BookOpen : FolderHeart
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Answers>({})
  const [error, setError] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'accepted' | 'mock'>('idle')
  const [trap, setTrap] = useState('')
  const locked = useRef(false)
  const focus = useRef<HTMLHeadingElement>(null)
  const q = quiz.questions[index]
  const value = q && answers[q.id]
  const done = state === 'accepted' || state === 'mock'
  useEffect(() => { if (open) focus.current?.focus() }, [index, open, done])

  function move(next: number) { setError(''); setIndex(next) }
  function answer(next: string | string[]) { setAnswers({ ...answers, [q.id]: next }); setError('') }
  async function submit() {
    if (locked.current) return
    for (const [i, item] of quiz.questions.entries()) {
      const issue = validate(item, answers[item.id])
      if (issue) { setIndex(i); setError(issue); return }
    }
    locked.current = true
    setState('sending')
    setError('')
    try { setState(await send(answers, trap)) }
    catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send your answers. Please try again.')
      locked.current = false
      setState('idle')
    }
  }

  return <section className="dossier" id="investigation" aria-label={quiz.title}>
    <div className="folder-tab"><TabIcon size={15} aria-hidden="true"/> {labels?.tab ?? 'Birthday dossier'}</div>
    <div className="paper">
      <header className="quiz-head"><div><h2>{quiz.title}</h2><p>{quiz.intro}</p></div>
      <span className="classified" aria-hidden="true">{labels?.stamp ?? 'Classified'}</span></header>
      {!open ? <button className="text-button" onClick={onStart}>{labels?.start ?? 'Begin questionnaire'}</button> : done ? <div role="status">
        <h3 ref={focus} tabIndex={-1}>{state === 'mock' ? 'Practice run complete.' : quiz.completionHeading}</h3>
        <p>{state === 'mock' ? 'Development preview only. No answers were sent.' : quiz.completionMessage}</p></div> : <>
        <div className="progress"><span>{q ? (labels?.step ?? 'Question') + ' ' + (index + 1) + ' of ' + quiz.questions.length : 'Final review'}</span>
        <progress aria-label="Questionnaire progress" value={index + 1} max={quiz.questions.length + 1}/></div>
        <h3 tabIndex={-1} ref={focus}>{q?.title ?? labels?.review ?? 'Review your answers'}</h3>
        {q ? <fieldset key={q.id} aria-describedby={error ? 'quiz-error' : undefined}><legend>{q.prompt} {!q.required && <small>(optional)</small>}</legend>
          {q.type === 'text' ? <><textarea aria-label={q.prompt} maxLength={q.maxLength} value={typeof value === 'string' ? value : ''} onChange={e => answer(e.target.value)}/>
          <small>{value?.length ?? 0} / {q.maxLength}</small></> : q.options.map(option => {
            const multi = q.type === 'multiple'
            const choices = Array.isArray(value) ? value : []
            return <label className="option" key={option}><input name={q.id} type={multi ? 'checkbox' : 'radio'}
              checked={multi ? choices.includes(option) : value === option}
              onChange={e => answer(multi ? (e.target.checked ? [...choices, option] : choices.filter(v => v !== option)) : option)}/>{option}</label>
          })}
          {value?.length ? <p className="feedback">{q.feedback}</p> : null}</fieldset> :
          <ol className="review">{quiz.questions.map((item, i) => <li key={item.id}><strong>{item.prompt}</strong><p>{readable(answers[item.id])}</p>
            <button className="text-button" disabled={locked.current} aria-label={'Edit ' + item.title} onClick={() => move(i)}>Edit</button></li>)}</ol>}
        <label className="trap" aria-hidden="true">Leave empty<input tabIndex={-1} autoComplete="off" value={trap} onChange={e => setTrap(e.target.value)}/></label>
        {error && <p id="quiz-error" role="alert">{error}</p>}
        <div className="actions">{index > 0 && <button disabled={locked.current} className="text-button" onClick={() => move(index - 1)}>Back</button>}
          {q ? <button className="primary" onClick={() => {
            const issue = validate(q, value)
            if (issue) setError(issue)
            else move(index + 1)
          }}>{index === quiz.questions.length - 1 ? labels?.review ?? 'Review answers' : labels?.next ?? 'Next'}</button> :
          <button className="primary" disabled={locked.current} onClick={submit}>{state === 'sending' ? 'Sending…' : labels?.submit ?? 'Send answers'}</button>}</div>
      </>}
      <p className="privacy"><LockKeyhole size={14} aria-hidden="true"/> Submitted answers are shared with the birthday planner.</p>
    </div>
  </section>
}
